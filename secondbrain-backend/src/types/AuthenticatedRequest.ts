import { Request } from "express";

export interface JwtPayload {
  userId: string;
  username: string;
}
// This defines a custom data type called JwtPayload — it says:

// "A JWT token (after decoding) will give us an object with two things
// : an id (string) and a username (string)."
export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

//  This creates a new type called AuthenticatedRequest,
//  which is just like the regular Request from Express, but with one extra property:

// It might have a user field — and that user follows the JwtPayload structure.
