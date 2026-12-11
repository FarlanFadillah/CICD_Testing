import bcrypt from "bcrypt";

export function generateHash(str) {
  return new Promise((resolve, reject) => {
    bcrypt.hash(str, 10, (err, val) => {
      if (err) reject(err);
      else resolve(val);
    });
  });
}

export function compareHash(password, hash) {
  return new Promise((resolve, reject) => {
    bcrypt.compare(password, hash, (err, same) => {
      if (err) reject(err);
      else resolve(same);
    });
  });
}
