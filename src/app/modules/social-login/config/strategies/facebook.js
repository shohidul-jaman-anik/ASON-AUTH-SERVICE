import { Strategy as FacebookStrategy } from 'passport-facebook';
import { findOrCreateSocialUser } from '../../social-login.utils.js';

const strategy = new FacebookStrategy({
    clientID: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_APP_SECRET,
    callbackURL: "/api/v1/auth-social/facebook/callback",
    profileFields: ['id', 'displayName', 'photos', 'email']
}, async (accessToken, refreshToken, profile, done) => {
    console.log("profile: facebook: ", profile);
    try {
        const user = await findOrCreateSocialUser(profile, 'facebook');
        return done(null, user);
    } catch (err) {
        return done(err, null);
    }
});

export default strategy;
