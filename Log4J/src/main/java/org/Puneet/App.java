package org.Puneet;

//Log4j Main Components
//
//Loggers: Loggers are responsible for capturing log messages and forwarding them to the appropriate output target (e.g. console, file). You can obtain a logger for a given class using the Logger.getLogger(Class) method.
//
//Appenders: Appenders are responsible for writing log messages to the desired output target. log4j comes with a variety of appenders for different output targets, such as the ConsoleAppender (for writing to the console) and the FileAppender (for writing to a file).
//
//Layouts: Layouts are responsible for formatting log messages in a specific way before they are output. For example, you can use a layout to specify that log messages should be output in a certain format (e.g. with a timestamp and the log level).
//
//Logging levels: log4j allows you to specify the "level" of a log message, which indicates its importance. The levels, in order of increasing importance, are TRACE, DEBUG, INFO, WARN, ERROR, and FATAL.
//
//Filters: Filters allow you to control which log messages are output based on certain criteria. For example, you can use a filter to only output log messages with a certain logging level (e.g. ERROR).
//
//Object Renderer: provides string representation of the login information.
//
//Log MAnager: reads the configuration parameters.

public class App 
{
    public static void main( String[] args )
    {
        Log4JTest.process();
        System.out.println( "Hello World!" );
    }
}
