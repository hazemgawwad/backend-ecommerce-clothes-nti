import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';

export const runBackup = () => {
    return new Promise((resolve, reject) => {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupName = `backup-${timestamp}`;
        const backupPath = path.join(process.cwd(), 'backups', backupName);

        if (!fs.existsSync(path.join(process.cwd(), 'backups'))) {
            fs.mkdirSync(path.join(process.cwd(), 'backups'), { recursive: true });
        }

        const mongodumpPath = `"C:\\Program Files\\MongoDB\\Tools\\100\\bin\\mongodump.exe"`;
        
        const cmd = `${mongodumpPath} --db=${process.env.DB_NAME} --out="${backupPath}"`;

        console.log("جاري تنفيذ الأمر:", cmd); 

        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                console.error("خطأ في الـ Backup:", error);
                return reject(error);
            }
            resolve({ 
                message: 'تم أخذ نسخة احتياطية بنجاح', 
                folder: backupName,
                path: backupPath 
            });
        });
    });
};