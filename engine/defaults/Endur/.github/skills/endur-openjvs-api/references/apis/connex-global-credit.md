# ConnexGlobalCredit

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ConnexGlobalCredit extends java.lang.Object`

Class containing Connex helper functions that allow the building of a Exposure definition and the ability to apply credit updates and view credit lines.

## Constructors

### `ConnexGlobalCredit`

```java
public ConnexGlobalCredit()
```

No description documented.

## Methods

### `buildExpDefnExportTable`

```java
public static Table buildExpDefnExportTable( Table exp_defn_list) throws OException
```

This function is used through OC to create and populate a table that can be used to export Credit/Risk Exposure Definitions. The function returns a table of tables containing Credit/Risk Exposure Definition Data.

**Parameters**
- exp_defn_list - Table *, A table containing a string column that contains the list of exposure definition names to export.

**Returns:** The function returns a freeable table of tables containing Credit/Risk Exposure Definition Data.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_BuildExpDefnExportTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listItemTable, retTable; // Build the export table based on the list of exposure definitions in listItemTable. listItemTable = Table.tableNew("listItemTable"); listItemTable.addCol("expDefName", COL_TYPE_ENUM.COL_STRING); listItemTable.addRow(); listItemTable.setString("expDefName", 1, "Sample Exposure Definition"); retTable = ConnexGlobalCredit.buildExpDefnExportTable(listItemTable); if (retTable == Util.NULL_TABLE){ OConsole.oprint("Unable to build Exposure Definition Export Table"); Util.exitFail(); } } }

### `importExpDefn`

```java
public static int importExpDefn( Table exp_defn_import) throws OException
```

Imports or exports an OC definition. This function is for use by internal OpenLink personnel only. Do not attempt to use this function. It will not be supported.

**Parameters**
- exp_defn_import - A table containing OC definition information.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportExpDefn

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `creditApplyExternalUpdates`

```java
public static Table creditApplyExternalUpdates( Table credit_updates, int program_type) throws OException
```

This function applies external credit updates. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- credit_updates - the credit updates
- program_type - the program type

**Returns:** A table containing a list of the updates applied.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreditApplyExternalUpdates

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `creditLineDrillDown`

```java
public static Table creditLineDrillDown( Table line_list, int program_type) throws OException
```

Drills down to return credit line details. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- line_list - the line list
- program_type - the program type

**Returns:** A table containing credit line details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreditLineDrillDown

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listItemTable, retTable; // Build the export table based on the list of exposure definitions in listItemTable. listItemTable = Table.tableNew("listItemTable"); listItemTable.addCol("expDefName", COL_TYPE_ENUM.COL_STRING); listItemTable.addRow(); listItemTable.setString("expDefName", 1, "Sample Exposure Definition"); retTable = ConnexGlobalCredit.buildExpDefnExportTable(listItemTable); if (retTable == Util.NULL_TABLE){ OConsole.oprint("Unable to build Exposure Definition Export Table"); Util.exitFail(); } } }
```

```java
Function Not Supported. This is an Openlink internal function and should not be used by scripters.
```

## Provenance

Embedded pages: `ConnexGlobalCredit.html`, `ConnexGlobalCredit_1.html`
