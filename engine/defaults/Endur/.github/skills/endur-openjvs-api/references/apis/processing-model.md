# ProcessingModel

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ProcessingModel extends java.lang.Object`

This class contains methods realted to Natural Gas Liquids processing.

## Constructors

### `ProcessingModel`

```java
public ProcessingModel()
```

No description documented.

## Methods

### `nglLoadAutoSimPlantTable`

```java
public static int nglLoadAutoSimPlantTable( Table plant_id_table) throws OException
```

No description documented.

**Parameters**
- plant_id_table -

**Throws**
- OException

**AvsFunction:** NGL_LoadAutoSimPlantTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglLoadAutoSimPlantTable`

```java
public static int nglLoadAutoSimPlantTable( Table plant_id_table, int prod_month) throws OException
```

No description documented.

**Parameters**
- plant_id_table -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_LoadAutoSimPlantTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrievePlantInletVols`

```java
public static int nglRetrievePlantInletVols( Table plant_inlet_vol_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- plant_inlet_vol_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_RetrievePlantInletVols

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrievePlantInletVols`

```java
public static int nglRetrievePlantInletVols( Table plant_inlet_vol_table, int plant_id, int prod_month) throws OException
```

No description documented.

**Parameters**
- plant_inlet_vol_table -
- plant_id -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_RetrievePlantInletVols

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrievePlantInletVols`

```java
public static int nglRetrievePlantInletVols( Table plant_inlet_vol_table, int plant_id, int prod_month, int election_type) throws OException
```

No description documented.

**Parameters**
- plant_inlet_vol_table -
- plant_id -
- prod_month -
- election_type -

**Throws**
- OException

**AvsFunction:** NGL_RetrievePlantInletVols

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month, 1) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrieveComponentAnalysis`

```java
public static int nglRetrieveComponentAnalysis( Table component_analysis_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- component_analysis_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_RetrieveComponentAnalysis

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrieveComponentAnalysis`

```java
public static int nglRetrieveComponentAnalysis( Table component_analysis_table, int plant_id, int prod_month) throws OException
```

No description documented.

**Parameters**
- component_analysis_table -
- plant_id -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_RetrieveComponentAnalysis

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrieveModels`

```java
public static int nglRetrieveModels( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_RetrieveModels

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglRetrieveModels`

```java
public static int nglRetrieveModels( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, int plant_id, int prod_month) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- plant_id -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_RetrieveModels

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglPlantInletVolTableMapFromModelSimFinTable`

```java
public static int nglPlantInletVolTableMapFromModelSimFinTable( Table plant_inlet_vol_table, Table ngl_model_sim_fin_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- plant_inlet_vol_table -
- ngl_model_sim_fin_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_PlantInletVolTable_MapFromModelSimFinTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglComponentAnalysisTableMapFromModelSimKoptTable`

```java
public static int nglComponentAnalysisTableMapFromModelSimKoptTable( Table component_analysis_table, Table ngl_model_sim_kopt_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- component_analysis_table -
- ngl_model_sim_kopt_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_ComponentAnalysisTable_MapFromModelSimKoptTable

### `nglModelSimSave`

```java
public static int nglModelSimSave( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, Table model_name_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- model_name_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_ModelSimSave

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglModelSimSave`

```java
public static int nglModelSimSave( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, Table model_name_table, int plant_id, int prod_month) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- model_name_table -
- plant_id -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_ModelSimSave

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }

### `nglCreateCommProcFromModelData`

```java
public static int nglCreateCommProcFromModelData( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, Table deal_tracking_num_table, int plant_id) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- deal_tracking_num_table -
- plant_id -

**Throws**
- OException

**AvsFunction:** NGL_CreateCommProcFromModelData

### `nglCreateCommProcFromModelData`

```java
public static int nglCreateCommProcFromModelData( Table ngl_model_sim_fin_table, Table ngl_model_sim_kopt_table, Table deal_tracking_num_table, int plant_id, int prod_month) throws OException
```

No description documented.

**Parameters**
- ngl_model_sim_fin_table -
- ngl_model_sim_kopt_table -
- deal_tracking_num_table -
- plant_id -
- prod_month -

**Throws**
- OException

**AvsFunction:** NGL_CreateCommProcFromModelData

### `nglCommProcessGenerationCreateTable`

```java
public static Table nglCommProcessGenerationCreateTable(int internal_lentity, int internal_bunit, int internal_portfolio, int external_lentity, int external_bunit, int external_portfolio, java.lang.String contract, int rate_schedule_id, java.lang.String reference) throws OException
```

No description documented.

**Parameters**
- internal_lentity -
- internal_bunit -
- internal_portfolio -
- external_lentity -
- external_bunit -
- external_portfolio -
- contract -
- rate_schedule_id -
- reference -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference } }

### `nglCommProcessGenerationCreateTableAddInlet`

```java
public static int nglCommProcessGenerationCreateTableAddInlet( Table ngl_comm_process_generation_table, int start_date, int end_date, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type, double fuel_percent) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- start_date -
- end_date -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -
- fuel_percent -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddInlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddInlet`

```java
public static int nglCommProcessGenerationCreateTableAddInlet( Table ngl_comm_process_generation_table, int start_date, int end_date, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type, double fuel_percent, int index_id) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- start_date -
- end_date -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -
- fuel_percent -
- index_id -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddInlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0, // fuel 0); // index_id ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddInlet`

```java
public static int nglCommProcessGenerationCreateTableAddInlet( Table ngl_comm_process_generation_table, int start_date, int end_date, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type, double fuel_percent, int index_id, double price) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- start_date -
- end_date -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -
- fuel_percent -
- index_id -
- price -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddInlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0, // fuel 0, // index_id 0.0); // price ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddOutlet`

```java
public static int nglCommProcessGenerationCreateTableAddOutlet( Table ngl_comm_process_generation_table, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddOutlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2, // deal_volume_type 0, // index_id 0.0); // price // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddOutlet`

```java
public static int nglCommProcessGenerationCreateTableAddOutlet( Table ngl_comm_process_generation_table, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type, int index_id) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -
- index_id -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddOutlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2, // deal_volume_type 0); // index_id // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddOutlet`

```java
public static int nglCommProcessGenerationCreateTableAddOutlet( Table ngl_comm_process_generation_table, int pipeline_id, int location_id, int idx_subgroup, int unit, double quantity, int deal_volume_type, int index_id, double price) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- pipeline_id -
- location_id -
- idx_subgroup -
- unit -
- quantity -
- deal_volume_type -
- index_id -
- price -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddOutlet

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTableAddFee`

```java
public static int nglCommProcessGenerationCreateTableAddFee( Table ngl_comm_process_generation_table, double charge, int fee_volume_calc_type) throws OException
```

No description documented.

**Parameters**
- ngl_comm_process_generation_table -
- charge -
- fee_volume_calc_type -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTable_AddFee

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `nglCommProcessGenerationCreateTransaction`

```java
public static Transaction nglCommProcessGenerationCreateTransaction( Transaction transaction_ptr, Table comm_process_generation_table) throws OException
```

No description documented.

**Parameters**
- transaction_ptr -
- comm_process_generation_table -

**Throws**
- OException

**AvsFunction:** NGL_CommProcessGeneration_CreateTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2, // deal_volume_type 0); // index_id // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `unwindErrorTableCreate`

```java
public static Table unwindErrorTableCreate() throws OException
```

Adds the appropriate columns to the error_table to be used by the unwindTableCommit function. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a pointer to error table

**Throws**
- OException - Throws an OException

**AvsFunction:** NGL_UnwindErrorTable_Create

**Example:** package com.customer.TestOct; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id = 1; int row; Table location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try{ if (source_id == SCHED_SOURCE_ID_PROD_SERV)){ Table error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_MPVE)){ Table error_table = ProcessingModel.nglunwindErrorTableCreate(); ProcessingModel.nglunwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e) { error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); error_table.destroy(); } }

### `unwindCommit`

```java
public static int unwindCommit( Table location_id_table, Table error_table, int prod_month, java.lang.String comment) throws OException
```

Performs an unwind process on Deals and Nominations that were booked with the Source ID MPVE and associated with the list of CTPs provided in the location_id_table. PREREQUISITES: UnwindTable_Create should have run successfully, as that function creates the table columns used by this function. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: The NGL-Midstream license and the security object 52111, "MPVE Unwind" are both required.

**Parameters**
- location_id_table - This table must contain an integer column called "location_id" as created by unwindTableCreate which must hold the set of CTP id numbers that will be used to unwind Deals and Nominations.
- error_table - This table must contain the columns added by the unwindTableCreate function. If any errors are encountered in the unwind process, they are logged in this table.
- prod_month - This should be the first day of the production month for which the unwind process should be performed.
- comment - This string will be used as the unwind comment and will be stored in the ps_unwind_history database table. This string cannot be blank.

**Returns:** OLF_RETUEN_SUCCEED/OLF_RETURN_APP_FAILURE

**Throws**
- OException - Throws an Oexception

**AvsFunction:** NGL_Unwind_Commit

**Example:** package com.customer.TestOct; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id = 1; int row; Table location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try{ if (source_id == SCHED_SOURCE_ID_PROD_SERV)){ Table error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_MPVE)){ Table error_table = ProcessingModel.nglunwindErrorTableCreate(); ProcessingModel.nglunwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e) { error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); error_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table plant_id_table, plant_inlet_vol_table, component_analysis_table, nglmodel_sim_fin_table, nglmodel_sim_kopt_table, model_name_table, deal_tracking_num_table; int prod_month, num_rows, plant_id; prod_month = OCalendar.convertYYYYMMToJd("200612"); // hard code for this example plant_id_table = Table.tableNew("plant_id_table"); if (ProcessingModel.nglLoadAutoSimPlantTable(plant_id_table, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } num_rows = plant_id_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ plant_id = plant_id_table.getInt("plant_id", row); plant_inlet_vol_table = Table.tableNew("plant_inlet_vol_table"); if (ProcessingModel.nglRetrievePlantInletVols( plant_inlet_vol_table, plant_id, prod_month, 1) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } component_analysis_table = Table.tableNew("component_analysis_table"); if (ProcessingModel.nglRetrieveComponentAnalysis( component_analysis_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } nglmodel_sim_fin_table = Table.tableNew("ProcessingModel.nglmodel_sim_fin_table"); nglmodel_sim_kopt_table = Table.tableNew("ProcessingModel.nglmodel_sim_kopt_table"); if (ProcessingModel.nglRetrieveModels( nglmodel_sim_fin_table, nglmodel_sim_kopt_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglPlantInletVolTableMapFromModelSimFinTable( plant_inlet_vol_table, nglmodel_sim_fin_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } if (ProcessingModel.nglComponentAnalysisTableMapFromModelSimKoptTable( component_analysis_table, nglmodel_sim_kopt_table, plant_id) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table = Table.tableNew("model_name_table"); if (ProcessingModel.nglModelSimSave( plant_inlet_vol_table, component_analysis_table, model_name_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } deal_tracking_num_table = Table.tableNew("deal_tracking_num_table"); if (ProcessingModel.nglCreateCommProcFromModelData( plant_inlet_vol_table, component_analysis_table, deal_tracking_num_table, plant_id, prod_month) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } model_name_table.viewTable(); deal_tracking_num_table.viewTable(); model_name_table.destroy(); deal_tracking_num_table.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0, // fuel 0); // index_id ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0, // fuel 0, // index_id 0.0); // price ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2); // deal_volume_type // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2, // deal_volume_type 0, // index_id 0.0); // price // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start_date, end_date; String name; Table table; Transaction tran; start_date = 39081; end_date = start_date + 30; name = "jr7"; table = ProcessingModel.nglCommProcessGenerationCreateTable( 20001, //internal_lentity 200003, // internal_bunit 20024, // internal_portfolio 20129, // external_lentity 20128, // external_bunit 20041, // external_portfolio name, // contract 20002, // rate_schedule_id name); // reference ProcessingModel.nglCommProcessGenerationCreateTableAddInlet(table, start_date, end_date, 40001, // pipeline 40027, // location 11, // idx_subgroup 14, // unit 1000.0, // quantity 2, // deal volume type 0.0); // fuel ProcessingModel.nglCommProcessGenerationCreateTableAddOutlet(table, 40001, // pipeline 40017, // location 10, // idx_subgroup 14, // unit 100.0, // quantity 2, // deal_volume_type 0); // index_id // processing charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.01, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type // fuel charge ProcessingModel.nglCommProcessGenerationCreateTableAddFee(table, 0.02, // charge FEE_VOLUME_CALC_TYPE.FEE_VOLUME_CALC_TYPE_PER_UNIT.toInt()); // volume type tran = ProcessingModel.nglCommProcessGenerationCreateTransaction(Util.NULL_TRAN, table); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
package com.customer.TestOct; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id = 1; int row; Table location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try{ if (source_id == SCHED_SOURCE_ID_PROD_SERV)){ Table error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_MPVE)){ Table error_table = ProcessingModel.nglunwindErrorTableCreate(); ProcessingModel.nglunwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e) { error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); error_table.destroy(); } }
```

## Provenance

Embedded pages: `ProcessingModel.html`, `ProcessingModel_1.html`
