import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { insertJobApplicationSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

const uploadsDir = path.join(process.cwd(), "server", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storageConfig = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storageConfig,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only PDF, DOC, and DOCX files are allowed."));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  const multerErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ message: "File size exceeds 5MB limit" });
      }
      return res.status(400).json({ message: err.message });
    }
    
    if (err) {
      return res.status(400).json({ message: err.message || "File upload error" });
    }
    
    next();
  };

  app.post("/api/applications", 
    (req, res, next) => {
      upload.single("resume")(req, res, (err) => {
        return multerErrorHandler(err, req, res, next);
      });
    },
    async (req, res) => {
      try {
        if (!req.file) {
          return res.status(400).json({ message: "Resume file is required" });
        }

        const validationResult = insertJobApplicationSchema.safeParse({
          name: req.body.name,
          email: req.body.email,
          phone: req.body.phone,
          resumeFilename: req.file.originalname,
          resumePath: req.file.path,
        });

        if (!validationResult.success) {
          if (req.file.path) {
            fs.unlinkSync(req.file.path);
          }
          const validationError = fromZodError(validationResult.error);
          return res.status(400).json({ message: validationError.message });
        }

        const application = await storage.createJobApplication(validationResult.data);

        res.status(201).json({
          message: "Application submitted successfully",
          application: {
            id: application.id,
            name: application.name,
            email: application.email,
            submittedAt: application.submittedAt,
          },
        });
      } catch (error) {
        if (req.file?.path && fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
        
        console.error("Error submitting application:", error);
        res.status(500).json({ 
          message: error instanceof Error ? error.message : "Failed to submit application" 
        });
      }
    }
  );

  app.get("/api/applications", async (req, res) => {
    try {
      const applications = await storage.getJobApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
