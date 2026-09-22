# OConsole

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OConsole extends java.lang.Object`

This class contains methods to output messages to the OpenLink console.

## Constructors

### `OConsole`

```java
public OConsole()
```

No description documented.

## Methods

### `println`

```java
public static void println(java.lang.String string) throws OException
```

Prints the input string to the console with an appended newline character

**Parameters**
- string - The string to write to the console

**Throws**
- OException - Same as 'OConsole.print()'

### `oprint`

```java
public static void oprint(int value) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value -

**Throws**
- OException

**AvsFunction:** printInt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i = 8; OConsole.oprint(i); } }

### `oprint`

```java
public static void oprint(double value) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value -

**Throws**
- OException

**AvsFunction:** printDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d = 3.12; OConsole.oprint(d); } }

### `oprint`

```java
public static void oprint(java.lang.String string) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string -

**Throws**
- OException

**AvsFunction:** printString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String s = "Hello World!"; OConsole.oprint(s); } }

### `oprint`

```java
public static void oprint( ODateTime dt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dt -

**Throws**
- OException

**AvsFunction:** printDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.dtNew(); OConsole.oprint(dt); //01 Jan 1900 12:00:00 AM dt.destroy(); } }

### `addListener`

```java
public static int addListener( INotifyUserTable listener) throws OException
```

This function starts listener of OConsole print events. Invoke method is being called with event data table as a parameter. The table has data on the first row in following columns: (Column Number, Column Name, Type, Description) 1, message, String, Message being printed on console 2, type, String, Message type MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- listener - instance of listener

**Returns:** Returns an internal handle to the listener. Can be used to remove listener at later time.

**Throws**
- OException

**AvsFunction:** OCONSOLE_AddListener

**Example:** import com.olf.openjvs.INotifyUserTable; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.toolkit.OLFToolkitAttach; public class ToolkitOlistenTest { public static void main(String[] args) throws OException, InterruptedException { OLFToolkitAttach toolkit = new OLFToolkitAttach(); toolkit.attachApp(); final String clientdata = "OConsole.addListener test"; OConsole.oprint(clientdata+" - this message will appear only in olisten window\n\n\n"); int handle = OConsole.addListener(new INotifyUserTable(){ public void invoke(Table message) { try { System.out.print(clientdata + " : " + message.getString(1, 1)); } catch (OException e) { e.printStackTrace(); } }}); OConsole.oprint(clientdata+" - this message will appear in olisten window and also in toolkit application output\n\n\n"); Thread.sleep(5000); OConsole.removeListener(handle); toolkit.detachApp(); } }

### `removeListener`

```java
public static void removeListener(int handle) throws OException
```

This function terminates listener of OConsole print events. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- handle - handle to listener returned by AddListener

**Throws**
- OException

**AvsFunction:** OCONSOLE_RemoveListener

**Example:** import com.olf.openjvs.INotifyUserTable; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.toolkit.OLFToolkitAttach; public class ToolkitOlistenTest { public static void main(String[] args) throws OException, InterruptedException { OLFToolkitAttach toolkit = new OLFToolkitAttach(); toolkit.attachApp(); final String clientdata = "OConsole.addListener test"; OConsole.oprint(clientdata+" - this message will appear only in olisten window\n\n\n"); int handle = OConsole.addListener(new INotifyUserTable(){ public void invoke(Table message) { try { System.out.print(clientdata + " : " + message.getString(1, 1)); } catch (OException e) { e.printStackTrace(); } }}); OConsole.oprint(clientdata+" - this message will appear in olisten window and also in toolkit application output\n\n\n"); Thread.sleep(5000); OConsole.removeListener(handle); toolkit.detachApp(); } }

### `print`

```java
public static void print(java.lang.String string)
```

This method will print an undecorated message to the OpenLink console. The message will not be prefixed in the standard manner as the messages printed from the core system. For example calling this method in the following manner: OConsole.message("Hello World"); Will put the following on the OpenLink console: Hello World Please see OConsole.message for the decorated format. This method can be called from any thread (in contrast to all other OpenJVS methods which do not allow methods to be called from threads other than the one running the IScript.execute method).

**Parameters**
- string - The message to be printed to the OpenLink console.

**AvsFunction:** otk_printString_threadsafe_wrapper

**Example:** package jvs_samples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OConsole_Message implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("Hello World\n"); } }

### `message`

```java
public static void message(java.lang.String string)
```

This method will print a decorated message to the OpenLink console. The message is decorated in the standard manner as the messages printed from the core system. For example calling this method in the following manner: OConsole.message("Hello World"); Will put the following on the OpenLink console: 23 Aug 2010 09:53:44 : Master(2800): Hello World This method can be called from any thread (in contrast to all other OpenJVS methods which do not allow methods to be called from threads other than the one running the IScript.execute method).

**Parameters**
- string - The string to print to the OpenLink console

**AvsFunction:** console_message

**Example:** package jvs_samples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OConsole_Message implements IScript { public void execute(IContainerContext context) throws OException { OConsole.message("Hello World"); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i = 8; OConsole.oprint(i); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d = 3.12; OConsole.oprint(d); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String s = "Hello World!"; OConsole.oprint(s); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.dtNew(); OConsole.oprint(dt); //01 Jan 1900 12:00:00 AM dt.destroy(); } }
```

```java
import com.olf.openjvs.INotifyUserTable; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.toolkit.OLFToolkitAttach; public class ToolkitOlistenTest { public static void main(String[] args) throws OException, InterruptedException { OLFToolkitAttach toolkit = new OLFToolkitAttach(); toolkit.attachApp(); final String clientdata = "OConsole.addListener test"; OConsole.oprint(clientdata+" - this message will appear only in olisten window\n\n\n"); int handle = OConsole.addListener(new INotifyUserTable(){ public void invoke(Table message) { try { System.out.print(clientdata + " : " + message.getString(1, 1)); } catch (OException e) { e.printStackTrace(); } }}); OConsole.oprint(clientdata+" - this message will appear in olisten window and also in toolkit application output\n\n\n"); Thread.sleep(5000); OConsole.removeListener(handle); toolkit.detachApp(); } }
```

```java
package jvs_samples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OConsole_Message implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("Hello World\n"); } }
```

```java
package jvs_samples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OConsole_Message implements IScript { public void execute(IContainerContext context) throws OException { OConsole.message("Hello World"); } }
```

## Provenance

Embedded pages: `OConsole.html`, `OConsole_1.html`
