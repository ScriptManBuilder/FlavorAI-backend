export interface AppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string[];
  jwt: {
    secret: string;
    expiresIn: string;
  };
  rateLimit: {
    ttl: number;
    limit: number;
  };
  fileUpload: {
    maxSize: number;
    allowedTypes: string[];
  };
  pagination: {
    defaultPageSize: number;
    maxPageSize: number;
  };
}
