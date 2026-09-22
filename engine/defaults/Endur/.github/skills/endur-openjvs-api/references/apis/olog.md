# OLog

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OLog extends java.lang.Object`

This class provides methods for writing information to the OpenLink error logs.

## Constructors

### `OLog`

```java
public OLog()
```

No description documented.

## Methods

### `logInfo`

```java
public static int logInfo(int error_code, java.lang.String string)
```

Write logging type information to the OpenLink logs.

**Parameters**
- error_code - A user supplied integer id representing the information being written to the OpenLink log.
- string - A string containing the information to be written to the OpenLink log.

**AvsFunction:** otk_olog_info

**Example:** package OpenJVS.samples; import com.olf.openjvs.*; public class OLog_test implements IScript { public void execute(IContainerContext context) throws OException { // The following Java code will log the following to the OpenLink log: // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): INFORMATION - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): SEVERE ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): WARNING - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! OLog.logError(3, "Hello World!\n"); OLog.logInfo(3, "Hello World!\n"); OLog.logSevere(3, "Hello World!\n"); OLog.logWarning(3, "Hello World!\n"); } }

### `logWarning`

```java
public static int logWarning(int error_code, java.lang.String string)
```

Write warning information to the OpenLink logs.

**Parameters**
- error_code - A user supplied integer id representing the information being written to the OpenLink log.
- string - A string containing the information to be written to the OpenLink log.

**AvsFunction:** otk_olog_warning

**Example:** package OpenJVS.samples; import com.olf.openjvs.*; public class OLog_test implements IScript { public void execute(IContainerContext context) throws OException { // The following Java code will log the following to the OpenLink log: // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): INFORMATION - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): SEVERE ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): WARNING - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! OLog.logError(3, "Hello World!\n"); OLog.logInfo(3, "Hello World!\n"); OLog.logSevere(3, "Hello World!\n"); OLog.logWarning(3, "Hello World!\n"); } }

### `logError`

```java
public static int logError(int error_code, java.lang.String string)
```

Write error information to the OpenLink logs.

**Parameters**
- error_code - A user supplied integer id representing the information being written to the OpenLink log.
- string - A string containing the information to be written to the OpenLink log.

**AvsFunction:** otk_olog_error

**Example:** package OpenJVS.samples; import com.olf.openjvs.*; public class OLog_test implements IScript { public void execute(IContainerContext context) throws OException { // The following Java code will log the following to the OpenLink log: // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): INFORMATION - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): SEVERE ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): WARNING - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! OLog.logError(3, "Hello World!\n"); OLog.logInfo(3, "Hello World!\n"); OLog.logSevere(3, "Hello World!\n"); OLog.logWarning(3, "Hello World!\n"); } }

### `logSevere`

```java
public static int logSevere(int error_code, java.lang.String string)
```

Write severe messages to the OpenLink logs.

**Parameters**
- error_code - A user supplied integer id representing the information being written to the OpenLink log.
- string - A string containing the information to be written to the OpenLink log.

**AvsFunction:** otk_olog_severe

**Example:** package OpenJVS.samples; import com.olf.openjvs.*; public class OLog_test implements IScript { public void execute(IContainerContext context) throws OException { // The following Java code will log the following to the OpenLink log: // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): INFORMATION - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): SEVERE ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): WARNING - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! OLog.logError(3, "Hello World!\n"); OLog.logInfo(3, "Hello World!\n"); OLog.logSevere(3, "Hello World!\n"); OLog.logWarning(3, "Hello World!\n"); } }

## Source examples

```java
package OpenJVS.samples; import com.olf.openjvs.*; public class OLog_test implements IScript { public void execute(IContainerContext context) throws OException { // The following Java code will log the following to the OpenLink log: // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): INFORMATION - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): SEVERE ERROR - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! // 24 Aug 2010 16:56:21:OLF Presentation Module(3888): WARNING - <executing script 'OLog_test'> >: OL:1000000-3 Hello World! OLog.logError(3, "Hello World!\n"); OLog.logInfo(3, "Hello World!\n"); OLog.logSevere(3, "Hello World!\n"); OLog.logWarning(3, "Hello World!\n"); } }
```

## Provenance

Embedded pages: `OLog.html`, `OLog_1.html`
