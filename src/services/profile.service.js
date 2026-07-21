const prisma = require("../config/prisma");

async function syncProfile(user) {

    const existing = await prisma.profile.findUnique({
        where: {
            authId: user.authId
        }
    });

    if (existing) {
        console.log("PROFILE EXISTS");
        return existing;
    }

    const profile = await prisma.profile.create({
        data: {
            authId: user.authId,
            email: user.email,
            name: user.name,
            provider: user.provider
        }
    });

    console.log("PROFILE CREATED:", profile);

    return profile;
}

module.exports = {
    syncProfile
};