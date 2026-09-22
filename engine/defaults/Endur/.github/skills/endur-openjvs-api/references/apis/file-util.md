# FileUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class FileUtil extends FileUtilBase`

This class contains utility methods with Endur/Findur file system.

## Constructors

### `FileUtil`

```java
public FileUtil()
```

No description documented.

## Methods

### `link`

```java
public static int link(int file_object_link_action, int file_object_link_object, int object_id, int iNodeID) throws OException
```

This function is used to link a user file to a deal or a party agreement. The user file can be an imported document, a link to a file, a url, or some other kind of data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_object_link_action -
- file_object_link_object -
- object_id -
- iNodeID -

**Throws**
- OException

**AvsFunction:** FILE_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FILE_OBJECT_LINK_ACTION_APPEND = 0; int FILE_OBJECT_LINK_OBJECT_DEAL = 0; try { FileUtil.link(FILE_OBJECT_LINK_ACTION_APPEND, FILE_OBJECT_LINK_OBJECT_DEAL, 20780, 25178); } catch (OException oerr) { OConsole.oprint("Failure to Connect\n"); Util.exitFail(); } OConsole.oprint("Link Success"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FILE_OBJECT_LINK_ACTION_APPEND = 0; int FILE_OBJECT_LINK_OBJECT_DEAL = 0; try { FileUtil.link(FILE_OBJECT_LINK_ACTION_APPEND, FILE_OBJECT_LINK_OBJECT_DEAL, 20780, 25178); } catch (OException oerr) { OConsole.oprint("Failure to Connect\n"); Util.exitFail(); } OConsole.oprint("Link Success"); } }
```

## Provenance

Embedded pages: `FileUtil.html`, `FileUtil_1.html`
