"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserAlreadyExists = exports.UserNotFound = void 0;
class UserNotFound extends Error {
}
exports.UserNotFound = UserNotFound;
class UserAlreadyExists extends Error {
}
exports.UserAlreadyExists = UserAlreadyExists;
