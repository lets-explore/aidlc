# Apm

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Apm extends java.lang.Object`

This class provides functionality for working with APM Service and APM Nomination Service.

## Constructors

### `Apm`

```java
public Apm()
```

No description documented.

## Methods

### `performOperation`

```java
public static int performOperation(int mode, int filloutparams_flag, Table APM_params, XString err_string) throws OException
```

This method is an internal infrastructure method that is used by the APM service OpenJVS pluigns to initiate and insert datasets into the database. It should not be used by client. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- mode - Mode of operation (e.g. initiate dataset, insert dataset, commit dataset).
- filloutparams_flag - Whether to return a list of the required params for the mode or to execute the mode.
- APM_params - A params table either returned from the function or passed through by the caller to execute the action (dependent on the getParamsFlag).
- err_string - An error string to be populated by the function in case of problems.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** APM_PerformOperation

### `stopService`

```java
public static int stopService(java.lang.String apm_service_name) throws OException
```

This method can be used to stop a running APM Service (Deal or Nomination). Corresponding Operation Services definition will be turned offline as well if APM Service property 'Always Monitor Incremental Updates' is set to 'No'. Note: Pending Ops Service log entries for this APM Service will NOT be cleared. Security privilege 26201 (Run Domain Services Manually) is required to use the method. If APM Service is not running, calling this method will be a no-op. ASSOCIATED_GUI_PROCESS: 'Stop Service' option for APM Deal Service / APM Nomination Service in Application Services screen MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 26201 (Run Domain Services Manually) is required to use the method.

**Parameters**
- apm_service_name - Name of the APM Service or APM Nomination Service

**Returns:** OLF_RETURN_SUCCEED if successful

**Throws**
- OException - Throws an exception if user doesn't have Security privilege 26201 (Run Domain Services Manually)

**AvsFunction:** APM_StopService

**Example:** package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopService("APM_AA"); return; } }

### `stopServiceAndMonitoring`

```java
public static int stopServiceAndMonitoring(java.lang.String apm_service_name) throws OException
```

This method can be used to stop an APM Service (Deal or Nomination) and the corresponding Operation Services definition. Pending Ops Service log entries for this APM Service will be cleared. Security privilege 26201 (Run Domain Services Manually) is required to use the method. Note: If Ops Services definition is offline Pending Ops Services log will NOT be cleared MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 26201 (Run Domain Services Manually) is required to use the method.

**Parameters**
- apm_service_name - Name of the APM Service or APM Nomination Service

**Returns:** OLF_RETURN_SUCCEED if successful

**Throws**
- OException - Throws an exception if user doesn't have Security privilege 26201 (Run Domain Services Manually)

**AvsFunction:** APM_StopServiceAndMonitoring

**Example:** package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopServiceAndMonitoring("APM_AA"); return; } }

### `stopMonitoring`

```java
public static int stopMonitoring(java.lang.String apm_service_name) throws OException
```

This method can be used to stop Incremental Monitoring for non-running APM Service (Deal or Nomination) by turning off the corresponding Operation Services definition. Pending Ops Service log entries for this APM Service will be cleared. Security privilege 26201 (Run Domain Services Manually) is required to use the method. If APM Service is running, calling this method will throw an exception. If Operation Services definition is offline, calling this method will be a no-op and Pending Ops Service log will not be cleared. ASSOCIATED_GUI_PROCESS: 'Stop Deal Monitoring' / 'Stop Nomination Monitoring' option for APM Deal Service / APM Nomination Service in Application Services screen MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security privilege 26201 (Run Domain Services Manually) is required to use the method.

**Parameters**
- apm_service_name - Name of the APM Service or APM Nomination Service

**Returns:** OLF_RETURN_SUCCEED if successful

**Throws**
- OException - Throws an exception if user doesn't have Security privilege 26201 (Run Domain Services Manually) Throws an exception If APM Service is running

**AvsFunction:** APM_StopMonitoring

**Example:** package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopMonitoring("APM_AA"); return; } }

### `addDealServicePortfolios`

```java
public static int addDealServicePortfolios(java.lang.String service_name, Table portfolio_names) throws OException
```

This method can be used to add portfolios to the "Portfolio" property of an APM Deal Service group Application Service. Currently this group includes APM and Risk Data Stream Services. For APM Service the "Portfolio" property can be found in the ApmService method. For Risk Data Stream Service the "Portfolio" property can be found in the InitService method. Service must be "Offline" for the method to proceed. Processing is atomic - either all the portfolios will be added or none. If portfolio is already selected in the method properties, no processing will occur and the method will succeed for that portfolio. Basic olisten message will be printed at the end of the operation on success or failure. More detailed messages will be printed if debugging is set for SERVICES_MGR or APM Debug Types for the running process. PREREQUISITES: The Service must be "Offline". ASSOCIATED_GUI_PROCESS: User can add portfolios in the Services Manager -> Edit Properties of the ApmService method for APM Service, or InitService method for Risk Data Stream Service. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- service_name - Name of the APM Service or Risk Data Stream Service
- portfolio_names - Table with the first column of type COL_STRING containing portfolio names to be added

**Returns:** OLF_RETURN_SUCCEED if successful

**Throws**
- OException - Exception will be thrown if: Invalid Service Name argument, Invalid Portfolios Table argument, Invalid portfolio name, Service does not belong to APM Deal Service group, Service is "Online" or "Offline (Monitoring)", Unable to save service properties.

**AvsFunction:** APM_AddDealServicePortfolios

**Example:** package com.customer.testservices; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class ModifyAPMPortfolios implements IScript { @Override public void execute(IContainerContext context) throws OException { final String serviceName = "APM_1"; Table addPfolioList = Table.tableNew(); addPfolioList.addCol("pfolios", COL_TYPE_ENUM.COL_STRING); addPfolioList.setString(1, addPfolioList.addRow(), "Int BLAST"); addPfolioList.setString(1, addPfolioList.addRow(), "Portfolio A"); addPfolioList.setString(1, addPfolioList.addRow(), "Portfolio B"); addPfolioList.setString(1, addPfolioList.addRow(), "Com Opt Deals"); Apm.addDealServicePortfolios(serviceName, addPfolioList); addPfolioList.destroy(); } }

### `deleteDealServicePortfolios`

```java
public static int deleteDealServicePortfolios(java.lang.String service_name, Table portfolio_names) throws OException
```

This method can be used to delete portfolios from the "Portfolio" property of an APM Deal Service group Application Service. Currently this group includes APM and Risk Data Stream Services. For APM Service the "Portfolio" property can be found in the ApmService method. For Risk Data Stream Service the "Portfolio" property can be found in the InitService method. Service must be "Offline" for the method to proceed. Processing is atomic - either all the portfolios will be deleted or none. If portfolio is already unselected in the method properties, no processing will occur and the method will succeed for that portfolio. Basic olisten message will be printed at the end of the operation on success or failure. More detailed messages will be printed if debugging is set for SERVICES_MGR or APM Debug Types for the running process. PREREQUISITES: The Service must be "Offline". ASSOCIATED_GUI_PROCESS: User can add portfolios in the Services Manager -> Edit Properties of the ApmService method for APM Service, or InitService method for Risk Data Stream Service. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- service_name - Name of the APM Service or Risk Data Stream Service
- portfolio_names - Table with the first column of type COL_STRING containing portfolio names to be deleted

**Returns:** OLF_RETURN_SUCCEED if successful

**Throws**
- OException - Exception will be thrown if: Invalid Service Name argument, Invalid Portfolios Table argument, Invalid portfolio name, Service does not belong to APM Deal Service group, Service is "Online" or "Offline (Monitoring)", Unable to save service properties.

**AvsFunction:** APM_DeleteDealServicePortfolios

**Example:** package com.customer.testservices; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class ModifyAPMPortfolios implements IScript { @Override public void execute(IContainerContext context) throws OException { final String serviceName = "APM_1"; Table delPfolioList = Table.tableNew(); delPfolioList.addCol("pfolios", COL_TYPE_ENUM.COL_STRING); delPfolioList.setString(1, delPfolioList.addRow(), "Int BLAST"); delPfolioList.setString(1, delPfolioList.addRow(), "Portfolio A"); delPfolioList.setString(1, delPfolioList.addRow(), "Portfolio B"); delPfolioList.setString(1, delPfolioList.addRow(), "Com Opt Deals"); Apm.deleteDealServicePortfolios(serviceName, delPfolioList); delPfolioList.destroy(); } }

## Source examples

```java
package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopService("APM_AA"); return; } }
```

```java
package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopServiceAndMonitoring("APM_AA"); return; } }
```

```java
package com.customer.apm_service_api; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_Service_APIScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); int retval = Apm.stopMonitoring("APM_AA"); return; } }
```

```java
package com.customer.testservices; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class ModifyAPMPortfolios implements IScript { @Override public void execute(IContainerContext context) throws OException { final String serviceName = "APM_1"; Table addPfolioList = Table.tableNew(); addPfolioList.addCol("pfolios", COL_TYPE_ENUM.COL_STRING); addPfolioList.setString(1, addPfolioList.addRow(), "Int BLAST"); addPfolioList.setString(1, addPfolioList.addRow(), "Portfolio A"); addPfolioList.setString(1, addPfolioList.addRow(), "Portfolio B"); addPfolioList.setString(1, addPfolioList.addRow(), "Com Opt Deals"); Apm.addDealServicePortfolios(serviceName, addPfolioList); addPfolioList.destroy(); } }
```

```java
package com.customer.testservices; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class ModifyAPMPortfolios implements IScript { @Override public void execute(IContainerContext context) throws OException { final String serviceName = "APM_1"; Table delPfolioList = Table.tableNew(); delPfolioList.addCol("pfolios", COL_TYPE_ENUM.COL_STRING); delPfolioList.setString(1, delPfolioList.addRow(), "Int BLAST"); delPfolioList.setString(1, delPfolioList.addRow(), "Portfolio A"); delPfolioList.setString(1, delPfolioList.addRow(), "Portfolio B"); delPfolioList.setString(1, delPfolioList.addRow(), "Com Opt Deals"); Apm.deleteDealServicePortfolios(serviceName, delPfolioList); delPfolioList.destroy(); } }
```

## Provenance

Embedded pages: `Apm.html`, `Apm_1.html`
