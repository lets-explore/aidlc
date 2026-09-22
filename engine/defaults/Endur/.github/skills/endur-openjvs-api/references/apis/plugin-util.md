# PluginUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PluginUtil extends java.lang.Object`

This class provides various utility functions for plugin-based operations.

## Constructors

### `PluginUtil`

```java
public PluginUtil()
```

No description documented.

## Methods

### `savePlugin`

```java
@Deprecated public static void savePlugin(java.lang.String filePath, java.lang.String projectName) throws OException
```

Deprecated. This function duplicates other, preferred, ways of compiling java plugins into the system such as Deployment Wizard CLI and OpenComponents API

**Parameters**
- filePath - An absolute path to the plugin file
- projectName - The name of the OpenJVS Project

**Throws**
- OException

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.savePlugin("c:/MyPlugins/A.java", "MyProject"); PluginUtil.getListBy().viewTable(); } }

### `savePlugins`

```java
@Deprecated public static void savePlugins(java.lang.String[] filePaths, java.lang.String projectName) throws OException
```

Deprecated. This function duplicates other, preferred, ways of compiling java plugins into the system such as Deployment Wizard CLI and OpenComponents API

**Parameters**
- filePaths - An array of absolute paths to the plugin files
- projectName - The name of the OpenJVS Project

**Throws**
- OException

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.savePlugins(new String[]{"c:/MyPlugins/A.java","c:/MyPlugins/B.java"}, "MyProject"); PluginUtil.getListBy().viewTable(); } }

### `compileAll`

```java
public static void compileAll() throws OException
```

Compiles all projects in the database and reports any compilation failures to the console

**Throws**
- OException

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.compileAll(); } }

### `getListBy`

```java
public static Table getListBy() throws OException
```

Creates a table containing plugin information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table of plugins

**Throws**
- OException - OException will be thrown in the result of a failure.

**AvsFunction:** PLUGIN_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy(); pluginList.viewTable(); } }

### `getListBy`

```java
public static Table getListBy(java.lang.String permiss) throws OException
```

Creates a table containing plugin information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.

**Returns:** A table of plugins

**Throws**
- OException - OException will be thrown in the result of a failure.

**AvsFunction:** PLUGIN_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX"); pluginList.viewTable(); } }

### `getListBy`

```java
public static Table getListBy(java.lang.String permiss, java.lang.String parent_dir) throws OException
```

Creates a table containing plugin information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL".

**Returns:** A table of plugins

**Throws**
- OException - OException will be thrown in the result of a failure.

**AvsFunction:** PLUGIN_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site"); pluginList.viewTable(); } }

### `getListBy`

```java
public static Table getListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search) throws OException
```

Creates a table containing plugin information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL".
- recursive_search - permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary. (added in 80R2)

**Returns:** A table of plugins

**Throws**
- OException - OException will be thrown in the result of a failure.

**AvsFunction:** PLUGIN_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site", 0); pluginList.viewTable(); } }

### `getListBy`

```java
public static Table getListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search, java.lang.String security_group) throws OException
```

Creates a table containing plugin information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL".
- recursive_search - permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary. (added in 80R2)
- security_group - Specifies the security groups of the plugins to list. Default = "ALL".

**Returns:** A table of plugins.

**Throws**
- OException - OException will be thrown in the result of a failure.

**AvsFunction:** PLUGIN_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site", 0, "My Security Group"); pluginList.viewTable(); } }

### `deletePlugin`

```java
public static int deletePlugin(int pluginId) throws OException
```

This method deletes a plugin from the database. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pluginId - The unique id of the plugin to delete.

**Returns:** OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on an error.

**Throws**
- OException

**AvsFunction:** PluginUtil_deletePlugin

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy(); PluginUtil.deletePlugin(pluginList.getInt(1,1)); // deletes the plugin in the first row pluginList.viewTable(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.savePlugin("c:/MyPlugins/A.java", "MyProject"); PluginUtil.getListBy().viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.savePlugins(new String[]{"c:/MyPlugins/A.java","c:/MyPlugins/B.java"}, "MyProject"); PluginUtil.getListBy().viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PluginUtil.compileAll(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy(); pluginList.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX"); pluginList.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site"); pluginList.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site", 0); pluginList.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy("RX", "/Plugins/Site", 0, "My Security Group"); pluginList.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pluginList = PluginUtil.getListBy(); PluginUtil.deletePlugin(pluginList.getInt(1,1)); // deletes the plugin in the first row pluginList.viewTable(); } }
```

## Provenance

Embedded pages: `PluginUtil.html`, `PluginUtil_1.html`
