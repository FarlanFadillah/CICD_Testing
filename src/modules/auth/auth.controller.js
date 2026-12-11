import asyncHandler from "../../shared/utils/asyncHandler.js";
import * as authService from "./auth.service.js";

export const register = asyncHandler(async (req, res, next) => {
  const { username, password } = res.body;

  const user = await authService.createUser({ username, password });

  res.status(200).json({
    success: true,
    data: {
      id: 1,
      username: "alan",
    },
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { username, password } = req.body;

  const token = await authService.genJWT({ username, password });

  res.status(200).json({
    success: true,
    message: "Login successfully",
    data: {
      token,
    },
  });
});
