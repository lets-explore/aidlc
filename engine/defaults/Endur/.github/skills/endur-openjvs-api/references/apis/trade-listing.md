# TradeListing

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TradeListing extends java.lang.Object`

Methods related to Trade Listing

## Constructors

### `TradeListing`

```java
public TradeListing()
```

No description documented.

## Methods

### `createTradeListingGridConfigFromBlotterConfig`

```java
public static OLF_RETURN_CODE createTradeListingGridConfigFromBlotterConfig(java.lang.String filename) throws OException
```

Creates a new Trade Listing grid configuration from a legacy Trade Listing blotter configuration. The new Trade Listing grid configuration will be created in AFS with the same configuration name as the legacy blotter configuraton. It creates a new AFS file with the same SaveAs name. For example, a Trade Listing blotter configuration with AFS filename PUBLIC/BLOTTER_TABLE_CONFIG/Trade Listing/MyTestConfig will create a new grid configuration named PUBLIC/GridConfiguration/Trade Listing/MyTestConfig MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This method should only be called when the script is executed in a GUI process. For example, from the Plugin Development or AVS Development desktops.

**Parameters**
- filename - Full AFS filename of legacy Trade Listing blotter configuration. This filename will be of the form "PUBLIC/BLOTTER_TABLE_CONFIG/Trade Listing/*" for public configurations or "USER:*:/BLOTTER_TABLE_CONFIG/Trade Listing/*" for private configurations.

**Returns:** OLF_RETURN_SUCCEED - success, OException thrown on failure

**Throws**
- OException - On Failure, an OException will be thrown.

**AvsFunction:** CreateTradeListingGridConfigFromBlotterConfig

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestTradeListing implements IScript { public void execute(IContainerContext context) throws OException { String filename=""; Table configs; // Retrieve all AFS files with filenames containing '%/BLOTTER_TABLE_CONFIG/Trade Listing/%' configs = Table.tableNew("Blotter Configs"); DBase.runSql("select filename from abacus_file_system where filename like '%/BLOTTER_TABLE_CONFIG/Trade Listing/%'"); DBase.createTableOfQueryResults(configs); configs.viewTable(); int row = 0; int numRows = configs.getNumRows(); OConsole.oprint("Creating " + numRows + " grid configurations...\n"); for (row = 1; row <= numRows; row++) { filename = configs.getString(1, row); OConsole.oprint("(" + row + " of " + numRows + ") - "); OConsole.oprint("Creating grid configuration from filename " + filename + "...\n"); try { TradeListing.createTradeListingGridConfigFromBlotterConfig(filename); OConsole.oprint("=========> Successfully created grid configuration from blotter configuration " + filename + ".\n"); } catch (OException e) { OConsole.oprint("XXXXXXXXXXX Failed to create grid configuration from blotter configuration " + filename + ": " + e.getMessage() + ".\n"); } } configs.destroy(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestTradeListing implements IScript { public void execute(IContainerContext context) throws OException { String filename=""; Table configs; // Retrieve all AFS files with filenames containing '%/BLOTTER_TABLE_CONFIG/Trade Listing/%' configs = Table.tableNew("Blotter Configs"); DBase.runSql("select filename from abacus_file_system where filename like '%/BLOTTER_TABLE_CONFIG/Trade Listing/%'"); DBase.createTableOfQueryResults(configs); configs.viewTable(); int row = 0; int numRows = configs.getNumRows(); OConsole.oprint("Creating " + numRows + " grid configurations...\n"); for (row = 1; row <= numRows; row++) { filename = configs.getString(1, row); OConsole.oprint("(" + row + " of " + numRows + ") - "); OConsole.oprint("Creating grid configuration from filename " + filename + "...\n"); try { TradeListing.createTradeListingGridConfigFromBlotterConfig(filename); OConsole.oprint("=========> Successfully created grid configuration from blotter configuration " + filename + ".\n"); } catch (OException e) { OConsole.oprint("XXXXXXXXXXX Failed to create grid configuration from blotter configuration " + filename + ": " + e.getMessage() + ".\n"); } } configs.destroy(); } }
```

## Provenance

Embedded pages: `TradeListing.html`, `TradeListing_1.html`
