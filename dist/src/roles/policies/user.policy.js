"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.canDeleteUser = exports.canEditUser = void 0;
const roles_constants_1 = require("../constants/roles.constants");
const canEditUser = (user, request) => {
    if (user.role === roles_constants_1.ROLES.ADMIN)
        return true;
    const targetUserId = request.params?.id;
    return targetUserId === user.sub;
};
exports.canEditUser = canEditUser;
const canDeleteUser = (user) => {
    return user.role === roles_constants_1.ROLES.ADMIN;
};
exports.canDeleteUser = canDeleteUser;
//# sourceMappingURL=user.policy.js.map