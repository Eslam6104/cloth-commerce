const {createLogger,format,transports} = require('winston');
const logger = createLogger({
level:process.env.ENV_STAGE ==='development'?'debug':'info',
format:format.combine(
    format.timestamp({format:'YYYY-MM-DD HH:mm:ss'}),
    format.errors({stack: true}),
    format.printf(( {timestamp,level,message,stack})=>{
       return  `${timestamp} | ${level.toUpperCase()} | ${message} ${stack ? `| ${stack}` : ''}`
    }),
    format.json()
),
transports:[
    new transports.Console(),
    new transports.File({filename:'logs/error.log',level:'error'}),
    new transports.File({filename:'logs/info.log',level:'info'}),
]

})
export default logger;