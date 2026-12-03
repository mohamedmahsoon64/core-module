// Part 1: Node.js Core Modules
// 1 - Write a function that logs the current file path and directory :-
function LogCurrentFilePathAndDirectory() {
    console.log("File:", __filename);
    console.log("Dir:", __dirname);
    console.log("==================1=================");
}

// Call the function to test it
LogCurrentFilePathAndDirectory();

// ==================1=================

//  2 - Write a function that takes a file path and returns its file name:-
const path = require('path');

function GetFileName(filePath) {
    return path.basename(filePath);
}

// Call the function to test it
console.log(GetFileName(__filename));
console.log("==================2=================");

// ==================2=================

// 3 - Write a function that builds a path from an object:-
function BuildPathFromObject(pathObject) {
    return path.join(pathObject.dir, pathObject.name + pathObject.ext);
}

// Call the function to test it
const testPathObject = { dir:"/folder", name:"app", ext:".js"}
console.log(BuildPathFromObject(testPathObject));
console.log("==================3=================");

// ==================3=================

// 4 - Write a function that returns the file extension from a given file path:-
function GetFileExtension(filePath) {
    return path.extname(filePath);
}

// Call the function to test it
console.log(GetFileExtension(__filename));
console.log("==================4=================");

// ==================4=================

// 5 - Write a function that parses a given path and returns its name and ext:-
function ParsePath(filePath) {
    const parsed = path.parse(filePath);
    return { name: parsed.name, ext: parsed.ext };
}

// Call the function to test it
console.log(ParsePath('/home/app/main.js'));
console.log("==================5=================");

// ==================5=================

// 6 - Write a function that checks whether a given path is absolute:-
function IsAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

// Call the function to test it
console.log(IsAbsolutePath(__filename));
console.log(IsAbsolutePath('/home/app/main.js'));
console.log("==================6=================");

// ==================6=================

// 7 - Write a function that joins multiple segments:-
function JoinSegments(segs) {
    return path.join(...segs);
}

// Call the function to test it
console.log(JoinSegments(["src","components", "App.js"]));
console.log("==================7=================");

// ==================7=================

// 8 - Write a function that resolves a relative path to an absolute one:-
function ResolveRelativePath(relativePath) {
    return path.resolve(relativePath);
}

// Call the function to test it
console.log(ResolveRelativePath("./index.js"));
console.log("==================8=================");

// ==================8=================

// 9 - Write a function that joins two paths:-
function JoinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

// Call the function to test it
console.log(JoinTwoPaths("/folder1", "folder2/file.txt"));
console.log("==================9=================");

// ==================9=================

// 10 - Write a function that deletes a file asynchronously:-
const fs = require('fs');
function DeleteFileAsync(filePath) {
    const fileName = path.basename(filePath);
    fs.unlink(filePath, (err) => {
        if (err) {
            console.error(`Error deleting file: ${err.message}`);
            return;
        } 
        console.log(`The: ${fileName} file deleted successfully`);
    });
}

// Call the function to test it
DeleteFileAsync(__dirname + "/file.txt");
console.log("==================10=================");

// ==================10=================

// 11 -  Write a function that creates a folder synchronously:-
function CreateFolderSync(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath);
        console.log(`Folder created successfully: ${folderPath}`);
    } else {
        console.log(`Folder already exists: ${folderPath}`);
    }
}

// Call the function to test it
CreateFolderSync(__dirname + "/newFolder");
console.log("==================11=================");

// ==================11=================

// 12 - Create an event emitter that listens for a "start" event and logs a welcome message:-
const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!.");
})
emitter.emit("start");
console.log("==================12=================");

// ==================12=================

// 13 - Emit a custom "login" event with a username parameter:-
emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

// Emit the "login" event to test it
emitter.emit("login", "JohnDoe");
console.log("==================13=================");

// ==================13=================

// 14 - Read a file synchronously and log its contents
const data = fs.readFileSync(__dirname + "/notes.txt", "utf-8");
console.log(data);
console.log("==================14=================");

// ==================14=================

// 15 - Write asynchronously to a file.
fs.writeFile(__dirname + "/async.txt", "This is some new content.", "utf-8", (err) => {
    if (err) {
        console.error(`Error writing to file: ${err.message}`);
        return;
    }
    console.log("File written successfully.");
    console.log("==================15=================");
});

// ==================15=================

// 16 - Check if a directory exists:-
const dirPath = __dirname + "/notes.txt";
if (fs.existsSync(dirPath)) {
    console.log(`Directory exists: ${dirPath}`);
} else {
    console.log(`Directory does not exist: ${dirPath}`);
}
console.log("==================16=================");

// ==================16=================

// 17 - Write a function that returns the OS platform and CPU architecture.
const os = require('os');

function getOSInfo() {
    return {
        platform: os.platform(),
        architecture: os.arch()
    };
}

console.log(getOSInfo());
console.log("==================17=================");

// ==================17=================

// 18 - Use a readable stream to read a file in chunks and log each chunk:-
const readStream = fs.createReadStream(__dirname + '/big.txt');
readStream.on('data', (chunk) => {
    console.log(`Received chunk: ${chunk}`);
});
readStream.on('end', () => {
    console.log('Finished reading file.');
});
console.log("==================18=================");

// ==================18=================

// 19 - Use readable and writable streams to copy content from one file to another:-
const sourceStream = fs.createReadStream(__dirname + '/source.txt');
const destStream = fs.createWriteStream(__dirname + '/dest.txt');

sourceStream.pipe(destStream);
destStream.on('finish', () => {
    console.log('File copied successfully.');
});
console.log("==================19=================");

// ==================19=================

// 20 - Create a pipeline that reads a file, compresses it, and writes it to another file:-
const zlib = require('zlib');
const { pipeline } = require('stream');
const sourceFile = __dirname + '/source.txt';
const compressedFile = __dirname + '/source.txt.gz';

pipeline(
    fs.createReadStream(sourceFile),
    zlib.createGzip(),
    fs.createWriteStream(compressedFile),
    (err) => {
        if (err) {
            console.error('Pipeline failed.', err);
        } else {
            console.log('Pipeline succeeded.');
        }
    }
);
console.log("==================20=================");