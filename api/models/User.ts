import mongoose, { Model, Document,  } from "mongoose";
import { UserFields } from "../types";
import jwt from "jsonwebtoken";
import config from "../config";
import argon2 from "argon2";

export interface UserMethods {
    checkPassword(password: string): Promise<boolean>;
    generateAuthToken(): void;
}

export interface UserDoc extends Document, UserFields, UserMethods {
    confirmPassword: string;
}

type UserModel = Model<UserFields, {}, UserMethods>;

const UserSchema = new mongoose.Schema<UserFields, UserModel, UserMethods>({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String
    }
});

UserSchema.virtual("confirmPassword")
    .get(function (this: any) {
        return this._tempConfirmPassword;
    })
    .set(function (this: any, value: string) {
        this._tempConfirmPassword = value;
    });

UserSchema.path("password").validate(function (this: any, value: string) {
    if (!this.isModified("password")) return true;

    if (value !== this.confirmPassword) {
        this.invalidate("confirmPassword", "Passwords do not match");
        return false;
    }
    return true;
});

UserSchema.path("username").validate(async function (this: any, value: string) {
    if (!this.isModified("username")) return true;
    const user = await mongoose.model("User").findOne({ username: value });
    return !user;
}, "Username already exists");

UserSchema.methods.generateAuthToken = function (this: any) {
    this.token = jwt.sign({ _id: this._id }, config.jwtSecret, { expiresIn: "30d" });
};

UserSchema.methods.checkPassword = function (this: any, password: string) {
    return argon2.verify(this.password, password);
};

UserSchema.pre("save", async function (this: any, next) {
    if (!this.isModified("password")) return next();
    try {
        this.password = await argon2.hash(this.password, {
            type: argon2.argon2id,
            memoryCost: 2 ** 16,
            timeCost: 3
        });
        next();
    } catch (e) {
        next(e as Error);
    }
});

UserSchema.set("toJSON", {
    transform: (_doc, ret) => {
        delete ret.password;
        delete ret.token;
        return ret;
    }
});

const User = mongoose.model<UserFields, UserModel>("User", UserSchema);

export default User;