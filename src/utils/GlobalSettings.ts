import { ConfigFile, DirAccess, OS } from 'godot';

const SETTINGS_PATH = 'user://rapid_lpc.cfg';

const settings = new ConfigFile();
settings.load(SETTINGS_PATH);

const executablePath = OS.get_executable_path();
const executableDirectory = executablePath.replace(/[\\/][^\\/]*$/, '');
const savedSpritesheetsPath = settings.get_value(
  'paths',
  'spritesheets',
  executableDirectory
) as string;

const initialSpritesheetsPath =
  savedSpritesheetsPath && DirAccess.dir_exists_absolute(savedSpritesheetsPath)
    ? savedSpritesheetsPath
    : executableDirectory;

export default {
  spritesheetsPath: initialSpritesheetsPath,
  exportPath: '',

  save(): void {
    const config = new ConfigFile();
    config.set_value('paths', 'spritesheets', this.spritesheetsPath);
    const error = config.save(SETTINGS_PATH);

    if (error !== 0) {
      console.error('Failed to save RapidLPC settings:', error);
    }
  },
};
