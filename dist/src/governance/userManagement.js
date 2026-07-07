"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserManager = void 0;
class UserManager {
    constructor() {
        this.users = new Map();
    }
    create(user) {
        this.users.set(user.id, user);
    }
    get(id) {
        return this.users.get(id);
    }
    update(id, data) {
        const user = this.users.get(id);
        if (user)
            this.users.set(id, { ...user, ...data });
    }
    delete(id) {
        this.users.delete(id);
    }
}
exports.UserManager = UserManager;
