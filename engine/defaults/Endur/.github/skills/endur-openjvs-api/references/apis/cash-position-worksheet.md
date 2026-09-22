# CashPositionWorksheet

**Package:** `com.olf.openjvs.treasury_dashboard`  
**Kind:** class  
**Declaration:** `public class CashPositionWorksheet extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

Class used for handling calling the CPW Calculations

## Constructors

### `CashPositionWorksheet`

```java
public CashPositionWorksheet()
```

Creates a new CashPositionWorksheet instance.

**Example:** package com.customer.treasurydashboardstubs; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.treasury_dashboard.CashPositionWorksheet; import com.olf.openjvs.treasury_dashboard.enums.ReportingPredefinedScreen; public class CashPositionWorksheetSample implements IScript { public void execute(IContainerContext iContainerContext) throws OException { runBalanceTransfer(); } protected void setConfiguration(CashPositionWorksheet cpw) throws OException { // The following calls are optional cpw.setScreenType(ReportingPredefinedScreen.ReportingPredefinedScreen_CashPositionViewByBusinessUnit); cpw.setConfigurationName("USER:administrator:/CPWConfiguration/Cash Position Desktop/{BDF8F542-B387-44C3-B3E2-5DFE88AEECBF}/default"); cpw.setQueryName("Query Test"); // The above calls are optional cpw.loadConfiguration(); } protected void runBalanceTransfer() { try (CashPositionWorksheet cpw = new CashPositionWorksheet()) { setConfiguration(cpw); cpw.calculateData(); cpw.balanceTransferSelectValidRows(); cpw.balanceTransferFillArgTable(); cpw.balanceTransferExecute(); } catch (Exception ex) { OConsole.print("Could not run the balance transfer processing: " + ex.getLocalizedMessage() + "\n"); } } }

## Methods

### `wrapCPtr`

```java
public static CashPositionWorksheet wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `getScreenType`

```java
public ReportingPredefinedScreen getScreenType() throws com.olf.openjvs.OException
```

Gets the current Screen Type associated with the instance MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Screen Type

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_GetScreenType

**Example:** See Constructor for a full example

### `setScreenType`

```java
public void setScreenType( ReportingPredefinedScreen screenType) throws com.olf.openjvs.OException
```

Sets the Screen Type on the current instance MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- screenType - The new Screen Type

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_SetScreenType

**Example:** See Constructor for a full example

### `getConfigurationName`

```java
public java.lang.String getConfigurationName() throws com.olf.openjvs.OException
```

Gets the current Configuration Name associated with the instance MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Configuration Name

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_GetConfigurationName

**Example:** See Constructor for a full example

### `setConfigurationName`

```java
public void setConfigurationName(java.lang.String configName) throws com.olf.openjvs.OException
```

Sets the Configuration Name on the current instance MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- configName - The new Configuration Name

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_SetConfigurationName

**Example:** See Constructor for a full example

### `getQueryName`

```java
public java.lang.String getQueryName() throws com.olf.openjvs.OException
```

Gets the current Query Name associated with the instance MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Query Name

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_GetQueryName

**Example:** See Constructor for a full example

### `setQueryName`

```java
public void setQueryName(java.lang.String queryName) throws com.olf.openjvs.OException
```

Sets the Query Name on the current instance MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- queryName - The new Query Name

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_SetQueryName

**Example:** See Constructor for a full example

### `loadConfiguration`

```java
public com.olf.openjvs.Table loadConfiguration() throws com.olf.openjvs.OException
```

Loads the configuration based on the current state of the instance MINIMUM_SYSTEM_VERSION: V19

**Returns:** The loaded configuration table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid or if there were issues loading the configuration.

**AvsFunction:** CashPositionWorksheet_LoadConfiguration

**Example:** See Constructor for a full example

### `getConfiguration`

```java
public com.olf.openjvs.Table getConfiguration() throws com.olf.openjvs.OException
```

Gets the current Configuration Table associated with the instance. NOTE: This does not fill the table, but gets the current table MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Configuration Table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_GetConfiguration

**Example:** See Constructor for a full example

### `setConfiguration`

```java
public void setConfiguration(com.olf.openjvs.Table config) throws com.olf.openjvs.OException
```

Sets the Configuration on the current instance MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- config - The new Configuration

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_SetConfiguration

**Example:** See Constructor for a full example

### `getCalculationData`

```java
public com.olf.openjvs.Table getCalculationData() throws com.olf.openjvs.OException
```

Gets the current Calculation Data associated with the instance. NOTE: This does not perform the calculations, but gets the current table. MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Calculation Data on the instance

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_GetCalculationData

**Example:** See Constructor for a full example

### `calculateData`

```java
public com.olf.openjvs.Table calculateData() throws com.olf.openjvs.OException
```

Calculates the data based on the current state of the instance. Calculations are in account currencies. FX Conversion Rates are not supported. MINIMUM_SYSTEM_VERSION: V19

**Returns:** The calculated data

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid or if there were issues calculating the data.

**AvsFunction:** CashPositionWorksheet_CalculateDataForInstance

**Example:** See Constructor for a full example

### `balanceTransferSelectValidRows`

```java
public void balanceTransferSelectValidRows() throws com.olf.openjvs.OException
```

Selects marks all rows that are valid for the Balance Transfer process PREREQUISITES: 'calculateData' should be called before calling this method to ensure the data has been correctly retrieved. MINIMUM_SYSTEM_VERSION: V19

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_BalanceTransferSelectValidRows

**Example:** See Constructor for a full example

### `balanceTransferGetArgTable`

```java
public com.olf.openjvs.Table balanceTransferGetArgTable() throws com.olf.openjvs.OException
```

Gets the current Balance Transfer Arguments Table associated with the instance. NOTE: This does not fill the table, but gets the current table MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Balance Transfer Arguments Table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_BalanceTransferGetArgTable

**Example:** See Constructor for a full example

### `balanceTransferFillArgTable`

```java
public com.olf.openjvs.Table balanceTransferFillArgTable() throws com.olf.openjvs.OException
```

Fills the Balance Transfer Arguments Table with the required data based on the Calculation Data PREREQUISITES: 'calculateData' should be called before this method to ensure the data has been calculated correctly. MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Balance Transfer Arguments Table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid or if there are issues in creating the table.

**AvsFunction:** CashPositionWorksheet_BalanceTransferFillArgTable

**Example:** See Constructor for a full example

### `balanceTransferExecute`

```java
public com.olf.openjvs.Table balanceTransferExecute() throws com.olf.openjvs.OException
```

Executes the Balance Transfer Plugin associated with the current instance PREREQUISITES: 'balanceTransferFillArgTable' should be called to ensure the Balance Transfer Arguments Table has been created correctly MINIMUM_SYSTEM_VERSION: V19

**Returns:** The Balance Transfer Plugin's return table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid or if there were issues running the plugin.

**AvsFunction:** CashPositionWorksheet_BalanceTransferExecute

**Example:** See Constructor for a full example

### `balanceTransferGetReturnTable`

```java
public com.olf.openjvs.Table balanceTransferGetReturnTable() throws com.olf.openjvs.OException
```

Gets the current Balance Transfer Return Table associated with the instance. NOTE: This does not fill the table, but gets the current table MINIMUM_SYSTEM_VERSION: V19

**Returns:** The current Balance Transfer Return Table

**Throws**
- com.olf.openjvs.OException - Can be thrown if the instance is not valid.

**AvsFunction:** CashPositionWorksheet_BalanceTransferGetReturnTable

**Example:** See Constructor for a full example

### `isValid`

```java
public static boolean isValid( CashPositionWorksheet cpw)
```

Determines if the instance of the object is valid MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- cpw - The current instance

**Returns:** true if valid, else false

**AvsFunction:** CashPositionWorksheet_IsValid

**Example:** See Constructor for a full example

## Source examples

```java
package com.customer.treasurydashboardstubs; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.treasury_dashboard.CashPositionWorksheet; import com.olf.openjvs.treasury_dashboard.enums.ReportingPredefinedScreen; public class CashPositionWorksheetSample implements IScript { public void execute(IContainerContext iContainerContext) throws OException { runBalanceTransfer(); } protected void setConfiguration(CashPositionWorksheet cpw) throws OException { // The following calls are optional cpw.setScreenType(ReportingPredefinedScreen.ReportingPredefinedScreen_CashPositionViewByBusinessUnit); cpw.setConfigurationName("USER:administrator:/CPWConfiguration/Cash Position Desktop/{BDF8F542-B387-44C3-B3E2-5DFE88AEECBF}/default"); cpw.setQueryName("Query Test"); // The above calls are optional cpw.loadConfiguration(); } protected void runBalanceTransfer() { try (CashPositionWorksheet cpw = new CashPositionWorksheet()) { setConfiguration(cpw); cpw.calculateData(); cpw.balanceTransferSelectValidRows(); cpw.balanceTransferFillArgTable(); cpw.balanceTransferExecute(); } catch (Exception ex) { OConsole.print("Could not run the balance transfer processing: " + ex.getLocalizedMessage() + "\n"); } } }
```

```java
See Constructor for a full example
```

## Provenance

Embedded pages: `CashPositionWorksheet.html`, `CashPositionWorksheet_1.html`
