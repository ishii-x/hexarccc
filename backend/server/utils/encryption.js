import crypto from 'crypto';
import bcrypt from 'bcryptjs';

// Encryption configuration
const algorithm = 'aes-256-cbc';
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-32-byte-long-encryption-key-!';
const key = crypto.scryptSync(ENCRYPTION_KEY, 'salt', 32);
const ivLength = 16;

// Password hashing
const SALT_ROUNDS = 12;

class EncryptionUtils {
    // Password hashing
    static async hashPassword(password) {
        return bcrypt.hash(password, SALT_ROUNDS);
    }

    static async comparePassword(password, hash) {
        return bcrypt.compare(password, hash);
    }

    // AES Encryption
    static encrypt(text) {
        if (!text) return text; // Handle empty values
        try {
            const iv = crypto.randomBytes(ivLength);
            const cipher = crypto.createCipheriv(algorithm, key, iv);
            let encrypted = cipher.update(text, 'utf8', 'hex');
            encrypted += cipher.final('hex');
            return iv.toString('hex') + ':' + encrypted;
        } catch (error) {
            console.error('Encryption error:', error);
            return text; // Return original if encryption fails
        }
    }

    static decrypt(encryptedText) {
        if (!encryptedText) return encryptedText; // Handle empty values
        if (typeof encryptedText !== 'string') return encryptedText; // Handle non-strings
        
        try {
            const parts = encryptedText.split(':');
            if (parts.length !== 2) return encryptedText; // Not properly formatted
            
            const iv = Buffer.from(parts[0], 'hex');
            const encrypted = parts[1];
            const decipher = crypto.createDecipheriv(algorithm, key, iv);
            let decrypted = decipher.update(encrypted, 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        } catch (error) {
            console.error('Decryption error:', error);
            return encryptedText; // Return original if decryption fails
        }
    }
}

export default EncryptionUtils;