import RNFS from 'react-native-fs';

const LOG_FILE = RNFS.DocumentDirectoryPath + '/simple.log';

class Logger {
  async log(message: string) {
    const timestamp = new Date().toLocaleTimeString();
    const logLine = `[${timestamp}] ${message}\n`;
      
    const exists = await RNFS.exists(LOG_FILE);
     
    if (!exists) {
      await RNFS.writeFile(LOG_FILE, '', 'utf8');
    }
      
    await RNFS.appendFile(LOG_FILE, logLine, 'utf8');
  }
}

export default new Logger();