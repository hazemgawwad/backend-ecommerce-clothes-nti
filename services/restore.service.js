import { exec } from 'child_process';
import path from 'path';

export const runRestore = (folderName) => {
    return new Promise((resolve, reject) => {
        const restorePath = path.join(process.cwd(), 'backups', folderName, process.env.DB_NAME);
        
        const cmd = `mongorestore --db=${process.env.DB_NAME} --drop "${restorePath}"`;

        exec(cmd, (error, stdout, stderr) => {
            if (error) reject(error);
            else resolve({ message: 'تم استعادة البيانات بنجاح' });
        });
    });
};