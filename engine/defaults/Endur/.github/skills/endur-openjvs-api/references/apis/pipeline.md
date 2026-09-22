# Pipeline

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Pipeline extends java.lang.Object`

This class contains methods related to pipelines in Endur.

## Constructors

### `Pipeline`

```java
public Pipeline()
```

No description documented.

## Methods

### `getRegion`

```java
public static int getRegion(int pipeline_id) throws OException
```

Gets a region's pipeline. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - the pipeline's id number

**Throws**
- OException

**AvsFunction:** COMM_GetRegionForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, region; pipeline_id = 40002; region = Pipeline.getRegion(pipeline_id); OConsole.oprint("\n" + region); } }

### `getLegalEntity`

```java
public static int getLegalEntity(int pipeline_id) throws OException
```

Gets a pipeline's legal entity. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pipeline_id - The pipeline's id number

**Throws**
- OException

**AvsFunction:** COMM_GetLegalEntityForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, lentity; // For a given pipeline id, returns the legal entity based upon the current system date pipeline_id = 40002; lentity = Pipeline.getLegalEntity(pipeline_id); OConsole.oprint("\n Legal Entity: " + lentity); } }

### `getLegalEntity`

```java
public static int getLegalEntity(int pipeline_id, int effectiveDate) throws OException
```

Gets a pipeline's legal entity. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - The pipeline's id number
- effectiveDate - Effective Date - entering a -1 will default to the current date, while a zero will default to the begining of time

**Throws**
- OException

**AvsFunction:** COMM_GetLegalEntityForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, lentity; // For a given pipeline id, returns the legal entity based upon the given date // In this example, today's date is used. pipeline_id = 40002; lentity = Pipeline.getLegalEntity(pipeline_id, OCalendar.today()); OConsole.oprint("\n Legal Entity: " + lentity); } }

### `getBusinessUnit`

```java
public static int getBusinessUnit(int pipeline_id) throws OException
```

Gets a pipeline's business unit. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pipeline_id - The pipeline's id number

**Throws**
- OException

**AvsFunction:** COMM_GetBusinessUnitForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, bunit; // For a given pipeline id, returns the business unit based upon the current system date pipeline_id = 40002; bunit = Pipeline.getBusinessUnit(pipeline_id); OConsole.oprint("\n Business Unit: " + bunit); } }

### `getBusinessUnit`

```java
public static int getBusinessUnit(int pipeline_id, int effectiveDate) throws OException
```

Gets a pipeline's business unit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - The pipeline's id number
- effectiveDate - Effective Date - entering a -1 will default to the current date, while a zero will default to the begining of time

**Throws**
- OException

**AvsFunction:** COMM_GetBusinessUnitForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, bunit; // For a gievn pipeline id, returns the business unit based upon the given date // In this example, today's date is used. pipeline_id = 40002; bunit = Pipeline.getBusinessUnit(pipeline_id, OCalendar.today()); OConsole.oprint("\n Business Unit: " + bunit); } }

### `getIndexGroup`

```java
public static int getIndexGroup(int pipeline_id) throws OException
```

Gets a pipeline's index group. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id -

**Throws**
- OException

**AvsFunction:** COMM_GetIndexGroupForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, idx_grp; pipeline_id = 40002; idx_grp = Pipeline.getIndexGroup(pipeline_id); OConsole.oprint("\n" + idx_grp); } }

### `getUnit`

```java
public static int getUnit(int pipeline_id) throws OException
```

Gets a pipeline's units. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - the pipeline id

**Throws**
- OException

**AvsFunction:** COMM_GetUnitForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, unit; pipeline_id = 40002; unit = Pipeline.getUnit(pipeline_id); OConsole.oprint("\n" + unit); } }

### `getDNS`

```java
public static java.lang.String getDNS(int pipeline_id) throws OException
```

Gets a pipeline's DNS. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - the pipeline's id number

**Throws**
- OException

**AvsFunction:** COMM_GetDNSForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; String DNS; pipeline_id = 40002; DNS = Pipeline.getDNS(pipeline_id); OConsole.oprint("\n" + DNS); } }

### `getVolumeTypeGroup`

```java
public static int getVolumeTypeGroup(int pipeline_id) throws OException
```

This function returns the volume type group associated with the given pipeline id. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- pipeline_id -

**Throws**
- OException - OException

**AvsFunction:** COMM_GetVolumeTypeGroupForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int volumeTypeGroup; volumeTypeGroup = Pipeline.getVolumeTypeGroup(pipelineId); OConsole.oprint("\Pipeline Id: " + pipelineId); OConsole.oprint("\nVolume type group: " + volumeTypeGroup); } }

### `getDateEffectiveName`

```java
public static java.lang.String getDateEffectiveName(int pipeline_id) throws OException
```

This function, given a pipeline_id and date, will return the Date-Effective Pipeline name for the given pipeline_id. If the input date is NULL, the current system date will be used. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pipeline_id - The pipeline's id number

**Returns:** Char pointer to date-effective pipeline name, NULL otherwise.

**Throws**
- OException

**AvsFunction:** COMM_GetDateEffectiveNameForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; // For a given pipeline id, returns the date-effective pipeline name based upon the current system date pipeline_id = 40002; String pipeline = Pipeline.getDateEffectiveName(pipeID); OConsole.oprint("\n Date Effective Name: " + pipeline); } }

### `getDateEffectiveName`

```java
public static java.lang.String getDateEffectiveName(int pipeline_id, int effectiveDate) throws OException
```

This function, given a pipeline_id and date, will return the Date-Effective Pipeline name for the given pipeline_id. If the input date is NULL, the current system date will be used. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pipeline_id - The pipeline's id number
- effectiveDate - Effective Date - entering a -1 will default to the current date, while a zero will default to the begining of time

**Returns:** Char pointer to date-effective pipeline name, NULL otherwise.

**Throws**
- OException

**AvsFunction:** COMM_GetDateEffectiveNameForPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; // For a given pipeline id, returns the Date-Effective pipeline name based upon the given date // In this example, today's date is used. pipeline_id = 40002; String pipeline = Pipeline.getDateEffectiveName(pipeID, OCalendar.today()); OConsole.oprint("\n Date Effective Name: " + pipeline); } }

### `updateAllPipelineNamesForEffectiveDate`

```java
public static void updateAllPipelineNamesForEffectiveDate() throws OException
```

Updates ALL of the pipeline names in gas_phys_pipelines from the current names in gas_phys_date_eff_pipes based upon the given effective date. If the effective date is not set, the current date will be used. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException

**AvsFunction:** COMM_UpdateAllPipelineNamesForEffectiveDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pipeline_table_before; Table pipeline_table_after; try { // View original table: DBaseTable.execISql(pipeline_table_before, "select * from gas_phys_pipelines"); pipeline_table_before.viewTable(); // Will update the gas_phys_pipelines in the databasebased on the current system date Pipeline.updateAllPipelineNamesForEffectiveDate(); // View updated table: DBaseTable.execISql(pipeline_table_after, "select * from gas_phys_pipelines"); pipeline_table_after.viewTable(); } catch (OException e) { Util.exitFail("updateAllPipelineNamesForEffectiveDate test: " + e.getMessage()); } finally { // Cleanup pipeline_table_before.destroy(); pipeline_table_after.destroy(); } } }

### `updateAllPipelineNamesForEffectiveDate`

```java
public static void updateAllPipelineNamesForEffectiveDate(int effectiveDate) throws OException
```

Updates ALL of the pipeline names in gas_phys_pipelines from the current names in gas_phys_date_eff_pipes based upon the given effective date. If the effective date is not set, the current date will be used. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- effectiveDate - Effective Date - entering a -1 will default to the current date, while a zero will default to the begining of time

**Throws**
- OException

**AvsFunction:** COMM_UpdateAllPipelineNamesForEffectiveDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pipeline_table_before; Table pipeline_table_after; try { // View original table: DBaseTable.execISql(pipeline_table_before, "select * from gas_phys_pipelines"); pipeline_table_before.viewTable(); // Based upon the given date, will update the gas_phys_pipelines in the database // In this example the current system date is used. Pipeline.updateAllPipelineNamesForEffectiveDate(OCalendar.today()); // View updated table: DBaseTable.execISql(pipeline_table_after, "select * from gas_phys_pipelines"); pipeline_table_after.viewTable(); } catch (OException e) { Util.exitFail("updateAllPipelineNamesForEffectiveDate test: " + e.getMessage()); } finally { // Cleanup pipeline_table_before.destroy(); pipeline_table_after.destroy(); } } }

### `getPipelineAcrossInterconnect`

```java
public static int getPipelineAcrossInterconnect(int location_id) throws OException
```

Gets a pipeline across an interconnect. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- location_id - from location id of a pipeline connected to a interconnect

**Throws**
- OException

**AvsFunction:** gp_get_pipeline_across_interconnect

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, otherLocationID; location_id = 40002;//from location of a pipeline connected to a interconnect //the to pipeline from a location through an interconnect given the from location_id otherLocationID = Pipeline.getPipelineAcrossInterconnect(location_id); OConsole.oprint("\n" + otherLocationID); } }

### `getQuantityPrecision`

```java
public static int getQuantityPrecision(int pipeline_id) throws OException
```

Returns Quantity Precision of a pipeline MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns 0 - 12 for number of digits, -1 means full precision

**Throws**
- OException

**AvsFunction:** COMM_GetQuantityPrecisionForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int qtyPrecision; qtyPrecision = Pipeline.getQuantityPrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nVolume Precision: " + qtyPrecision); } }

### `getSecondaryQuantityPrecision`

```java
public static int getSecondaryQuantityPrecision(int pipeline_id) throws OException
```

Returns Secondary Quantity Precision of a DUOM pipeline MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns 0 - 12 for number of digits, -1 means full precision

**Throws**
- OException

**AvsFunction:** COMM_GetSecondaryQuantityPrecisionForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int secQtyPrecision; secQtyPrecision = Pipeline.getSecondaryQuantityPrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nSecondary Precision: " + secQtyPrecision); } }

### `getGrossHeatValuePrecision`

```java
public static int getGrossHeatValuePrecision(int pipeline_id) throws OException
```

Returns Gross Heat Value Precision of a DUOM pipeline MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns 0 - 12 for number of digits, -1 means full precision

**Throws**
- OException

**AvsFunction:** COMM_GetGrossHeatingValuePrecisionForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int GHVQtyPrecision; GHVQtyPrecision = Pipeline.getGrossHeatValuePrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nGHV Precision: " + GHVQtyPrecision); } }

### `getSecondaryUnit`

```java
public static int getSecondaryUnit(int pipeline_id) throws OException
```

Returns Secondary Unit of a DUOM pipeline MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns numeric value of the unit or -1 if pipeline not found

**Throws**
- OException

**AvsFunction:** COMM_GetSecondaryUnitForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int secUnit; secUnit = Pipeline.getSecondaryUnit(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nSecondary Unit: " + secUnit); } }

### `isPipelineDualUnitOfMeasure`

```java
public static boolean isPipelineDualUnitOfMeasure(int pipeline_id) throws OException
```

Determine if pipleine is dual UOM MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns true if dual UOM or false if not

**Throws**
- OException

**AvsFunction:** COMM_IsPipelineDualUOM

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isDualUOM; isDualUOM = Pipeline.isPipelineDualUnitOfMeasure(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs Dual UOM Pipeline: " + isDualUOM); } }

### `isActive`

```java
public static boolean isActive(int pipeline_id) throws OException
```

Determine if a pipeline is active MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns true if the pipeline is active or false if not

**Throws**
- OException

**AvsFunction:** COMM_IsPipelineActive

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isActive; isActive = Pipeline.isPipelineActive(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs Active Pipeline: " + isActive); } }

### `updateNomAndTranForPipelineDualUOMChanged`

```java
public static OLF_RETURN_CODE updateNomAndTranForPipelineDualUOMChanged(int pipeline_id) throws OException
```

function to fix tran and nom when pipeline switched from non-dual UOM to dual UOM or vice versa MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** return OLF_RETURN_SUCCEED if success, otherwise OLF_RETURN_INVALID_ARG on failure OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException

**AvsFunction:** COMM_Update_Nom_Tran_For_Pipeline_DualUOM_Changed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; try{ Pipeline.updateNomAndTranForPipelineDualUOMChanged(pipelineId); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint("update Nom and Tran failed...\n"); } else{ OConsole.oprint("update Nom and Tran Sucessed...\n"); } } catch (OException e){ Util.exitFail("updateNomAndTranForPipelineDualUOMChanged test: " + e.getMessage()); } } }

### `isEDI`

```java
public static boolean isEDI(int pipeline_id) throws OException
```

Determine if a pipeline supports EDI (Electronic Data Interchange) PREREQUISITES: Requires gMotion license MINIMUM_SYSTEM_VERSION: V23 SPECIFIC_CONTEXT: Endur Nom Type gMotion

**Parameters**
- pipeline_id - Pipeline Id

**Returns:** Returns true if the pipeline supports EDI or false if not

**Throws**
- OException

**AvsFunction:** COMM_GetEdiFlagForPipeline

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isEDI; isEDI = Pipeline.isEDI(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs EDI Pipeline value: " + isEDI); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, region; pipeline_id = 40002; region = Pipeline.getRegion(pipeline_id); OConsole.oprint("\n" + region); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, lentity; // For a given pipeline id, returns the legal entity based upon the current system date pipeline_id = 40002; lentity = Pipeline.getLegalEntity(pipeline_id); OConsole.oprint("\n Legal Entity: " + lentity); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, lentity; // For a given pipeline id, returns the legal entity based upon the given date // In this example, today's date is used. pipeline_id = 40002; lentity = Pipeline.getLegalEntity(pipeline_id, OCalendar.today()); OConsole.oprint("\n Legal Entity: " + lentity); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, bunit; // For a given pipeline id, returns the business unit based upon the current system date pipeline_id = 40002; bunit = Pipeline.getBusinessUnit(pipeline_id); OConsole.oprint("\n Business Unit: " + bunit); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, bunit; // For a gievn pipeline id, returns the business unit based upon the given date // In this example, today's date is used. pipeline_id = 40002; bunit = Pipeline.getBusinessUnit(pipeline_id, OCalendar.today()); OConsole.oprint("\n Business Unit: " + bunit); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, idx_grp; pipeline_id = 40002; idx_grp = Pipeline.getIndexGroup(pipeline_id); OConsole.oprint("\n" + idx_grp); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id, unit; pipeline_id = 40002; unit = Pipeline.getUnit(pipeline_id); OConsole.oprint("\n" + unit); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; String DNS; pipeline_id = 40002; DNS = Pipeline.getDNS(pipeline_id); OConsole.oprint("\n" + DNS); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int volumeTypeGroup; volumeTypeGroup = Pipeline.getVolumeTypeGroup(pipelineId); OConsole.oprint("\Pipeline Id: " + pipelineId); OConsole.oprint("\nVolume type group: " + volumeTypeGroup); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; // For a given pipeline id, returns the date-effective pipeline name based upon the current system date pipeline_id = 40002; String pipeline = Pipeline.getDateEffectiveName(pipeID); OConsole.oprint("\n Date Effective Name: " + pipeline); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipeline_id; // For a given pipeline id, returns the Date-Effective pipeline name based upon the given date // In this example, today's date is used. pipeline_id = 40002; String pipeline = Pipeline.getDateEffectiveName(pipeID, OCalendar.today()); OConsole.oprint("\n Date Effective Name: " + pipeline); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pipeline_table_before; Table pipeline_table_after; try { // View original table: DBaseTable.execISql(pipeline_table_before, "select * from gas_phys_pipelines"); pipeline_table_before.viewTable(); // Will update the gas_phys_pipelines in the databasebased on the current system date Pipeline.updateAllPipelineNamesForEffectiveDate(); // View updated table: DBaseTable.execISql(pipeline_table_after, "select * from gas_phys_pipelines"); pipeline_table_after.viewTable(); } catch (OException e) { Util.exitFail("updateAllPipelineNamesForEffectiveDate test: " + e.getMessage()); } finally { // Cleanup pipeline_table_before.destroy(); pipeline_table_after.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pipeline_table_before; Table pipeline_table_after; try { // View original table: DBaseTable.execISql(pipeline_table_before, "select * from gas_phys_pipelines"); pipeline_table_before.viewTable(); // Based upon the given date, will update the gas_phys_pipelines in the database // In this example the current system date is used. Pipeline.updateAllPipelineNamesForEffectiveDate(OCalendar.today()); // View updated table: DBaseTable.execISql(pipeline_table_after, "select * from gas_phys_pipelines"); pipeline_table_after.viewTable(); } catch (OException e) { Util.exitFail("updateAllPipelineNamesForEffectiveDate test: " + e.getMessage()); } finally { // Cleanup pipeline_table_before.destroy(); pipeline_table_after.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, otherLocationID; location_id = 40002;//from location of a pipeline connected to a interconnect //the to pipeline from a location through an interconnect given the from location_id otherLocationID = Pipeline.getPipelineAcrossInterconnect(location_id); OConsole.oprint("\n" + otherLocationID); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int qtyPrecision; qtyPrecision = Pipeline.getQuantityPrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nVolume Precision: " + qtyPrecision); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int secQtyPrecision; secQtyPrecision = Pipeline.getSecondaryQuantityPrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nSecondary Precision: " + secQtyPrecision); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int GHVQtyPrecision; GHVQtyPrecision = Pipeline.getGrossHeatValuePrecision(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nGHV Precision: " + GHVQtyPrecision); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; int secUnit; secUnit = Pipeline.getSecondaryUnit(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nSecondary Unit: " + secUnit); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isDualUOM; isDualUOM = Pipeline.isPipelineDualUnitOfMeasure(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs Dual UOM Pipeline: " + isDualUOM); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isActive; isActive = Pipeline.isPipelineActive(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs Active Pipeline: " + isActive); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; try{ Pipeline.updateNomAndTranForPipelineDualUOMChanged(pipelineId); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint("update Nom and Tran failed...\n"); } else{ OConsole.oprint("update Nom and Tran Sucessed...\n"); } } catch (OException e){ Util.exitFail("updateNomAndTranForPipelineDualUOMChanged test: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pipelineId = 40002; boolean isEDI; isEDI = Pipeline.isEDI(pipelineId); OConsole.oprint("\nPipeline Id: " + pipelineId); OConsole.oprint("\nIs EDI Pipeline value: " + isEDI); } }
```

## Provenance

Embedded pages: `Pipeline.html`, `Pipeline_1.html`
