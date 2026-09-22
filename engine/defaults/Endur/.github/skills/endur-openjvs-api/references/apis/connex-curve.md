# ConnexCurve

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ConnexCurve extends java.lang.Object`

Class containing Connex helper functions to build and retrieve curve data (input and ouput).

## Constructors

### `ConnexCurve`

```java
public ConnexCurve()
```

No description documented.

## Methods

### `curveInputDataRetrieve`

```java
public static Table curveInputDataRetrieve( Table curve_tbl) throws OException
```

Retrieve input data for a specified OC curve (See the OC Method Documentation for further details.). OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- curve_tbl - A table with the specific OC curve structure in accordance with the curve DTD, specifying the retrieval of curve input data.

**Returns:** A table with the specific OC curve structure in accordance with the curve DTD, with the requested curve input data.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CurveInputDataRetrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, inputData; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Determine if the request is for Input or Output data. // if (curveData.getColNum(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_TAG.toInt())) > 0){ inputData = ConnexCurve.curveInputDataRetrieve(curveData); if (Table.isTableValid(inputData) == 0){ // Error is provided by data retrieve function. // error_proc("CURVE RETRIEVE: Could Not Retrieve Input Data for " + curveName + "!", //OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); // Util.exitFail(); } } } }

### `curveOutputDataRetrieve`

```java
public static Table curveOutputDataRetrieve( Table curve_tbl) throws OException
```

Retrieve output data for a specified OC curve. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- curve_tbl - A table with the specific OC curve structure in accordance with the curve DTD, specifying the retrieval of curve output data.

**Returns:** A table with the specific OC curve structure in accordance with the curve DTD, with the requested curve output data.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CurveOutputDataRetrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, outputData; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); outputData = ConnexCurve.curveOutputDataRetrieve(curveData); if (Table.isTableValid(outputData) == 0){ // Error is returned by the data retrieve function. } else if (outputData.getNumRows() > 0){ ConnexUtility.setReturnTable(outputData, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE.toInt()); } else { //error_proc("CURVE RETRIEVE: Could Not Retrieve Output Data for " + curveName + "!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `defaultCurveToTable`

```java
public static Table defaultCurveToTable(int data_type, int table_type) throws OException
```

Retrieves a table that represents a default (empty) OC curve as described by the OC DTDs. The table has a single row in each table of the structure with either a "1" or "0" indicating whether the field is required or not as described by the DTDs. OC Functions are licensed separately. You only get these if you license OC. The different data tables that can be returned can be viewed by examining the curve output and input tables as displayed by the Endur/Findur Market Manager for a specific curve.

**Parameters**
- data_type - An integer value that specifies whether the curve structure is to specify curve output data or curve input data. The enumerations, OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA (=1), or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA (=0) can be used to specify output or input data, respectively.
- table_type - This argument is only valid for a data_type equal to OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA. It requires an integer value that specifies whether the output data table is constructed to hold rate or price information. The enumerations, OC_CURVE_OUTPUT_TABLE_TYPES_ENUM.OC_CURVE_RATES_OUTPUT_DATA (=1), or OC_CURVE_OUTPUT_TABLE_TYPES_ENUM.OC_CURVE_PRICE_OUTPUT_DATA (=0) can be used to specify the rate or price formats, respectively.

**Returns:** A table that provides a default (empty) structure of an OC curve. This table structure is the same as the one created by OC when processing a request (XML to Table conversion process).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DefaultCurveToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newCurveTbl; // Obtain a default curve table. newCurveTbl = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Delete unneccessary columns. newCurveTbl.delCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORCEREFRESH_TAG.toInt())); } }

### `getCurveId`

```java
public static int getCurveId(java.lang.String curve_name) throws OException
```

Retrieve the Endur/Findur unique id for a curve given its name. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- curve_name - The name of a curve currently configured in the database. The curve was configured using Endur/Findur Market Manager Functionality. This name can be specified without regard to a specific case.

**Returns:** An integer value for the unique id given to a curve when configured and saved to the database using Endur/Findur Market Manager Functionality.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetCurveId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, errorLog; String curveName, errMsg; int curveId, totalErrors; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // Check for a Logged Error. totalErrors = ConnexUtility.numErrorsInErrorLog(); if (totalErrors > 0) { errorLog = ConnexUtility.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString(2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }

### `isFieldCurveInputDataPointField`

```java
public static int isFieldCurveInputDataPointField(java.lang.String field_name) throws OException
```

Checks to see if the given field is a Curve Input Data Point Field.

**Parameters**
- field_name - the name of the field.

**Returns:** returns a 1 on success 0 on failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsFieldCurveInputDataPointField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }

### `isFieldCurveInputField`

```java
public static int isFieldCurveInputField(java.lang.String field_name) throws OException
```

Verify whether a field is an OC Curve Input Field. An OC Curve Input Field is defined as a field that can be used to specify curve input elements for use in the building of OC curve table structures in accordance with the curve DTD (i.e. crvi:category). OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- field_name - A string to be tested against the values used to specify OC curve input elements.

**Returns:** A 1 (one) will be returned if the field is an OC Curve Input Field. A 0 (zero) will be returned to signify that the field_name is not an OC Curve Input Field.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsFieldCurveInputField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }

### `isFieldCurveOutputField`

```java
public static int isFieldCurveOutputField(java.lang.String field_name) throws OException
```

Verify whether a field is an OC Curve Output Field. An OC Curve Output Field is defined as a field that can be used to specify curve output elements for use in the building of OC curve table structures in accordance with the curve DTD (i.e. crvo:bmo). OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- field_name - A string to be tested against the values used to specify OC curve output elements.

**Returns:** A 1 (one) will be returned if the field is an OC Curve Output Field. A 0 (zero) will be returned to signify that the field_name is not an OC Curve Output Field.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsFieldCurveOutputField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }

### `isCurveInputFieldReadOnly`

```java
public static int isCurveInputFieldReadOnly(java.lang.String field_name) throws OException
```

Verify whether an OC Curve Input Field or OC Curve Input Data Point Field can have its value modified (saved to the database) or is read only. This function first verifies whether the field name provided is either an OC Curve Input Field or an OC Curve Input Data Point Field by calling the isFieldCurveInputField and isFieldCurveInputDataPointField functions. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- field_name - A string to be tested against the values used to specify OC curve input elements.

**Returns:** A 1 (one) will be returned if the field is read only. A 0 (zero) will be returned to signify that the field's value can be modified in the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsCurveInputFieldReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }

### `isCurveOutputFieldReadOnly`

```java
public static int isCurveOutputFieldReadOnly(java.lang.String field_name) throws OException
```

Verify whether an OC Curve Output Field can have its value modified (saved to the database) or is read only. This function first verifies whether the field name provided is an OC Curve Output Field by calling the isFieldCurveOutputField function. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- field_name - A string to be tested against the values used to specify ORIEN curve output elements.

**Returns:** A 1 (one) will be returned if the field is read only. A 0 (zero) will be returned to signify that the field's value can be modified in the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsCurveOutputFieldReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }

### `getCurveInputDataFieldName`

```java
public static java.lang.String getCurveInputDataFieldName(int tag) throws OException
```

Allows the retrieval of the content data that can be specified in the OC Data Point Field Name element for the OC standard curve object given a specific enumeration. OC Functions are licensed Separately. You only get these if you license OC. Available tag enumerations: OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_BO_SPREAD, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_INPUT_BID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_INPUT_MID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_INPUT_OFFER, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_BID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_MID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_OFFER, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_SPREAD_BID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_SPREAD_MID, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_SPREAD_OFFER, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_ADJ, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_LAG, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_BETA, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_DEFAULT_LOAD, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EXPENSE_LOAD, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_CHANGE, OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_CLOSE

**Parameters**
- tag - An integer enumeration specifying the element name desired (See comments below).

**Returns:** The name (i.e. Input Mid) for the given enumeration (i.e. OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_INPUT_MID). These enumerations are case sensitive.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_GetCurveInputDataFieldName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldNameStr = ""; Table gptInfoTbl, gptInfoUpdateTbl, fieldNames, formulaFieldNames; gptInfoTbl = Table.tableNew(); gptInfoUpdateTbl = Table.tableNew(); fieldNames = Table.tableNew(); formulaFieldNames = Table.tableNew(); // Check for the specification of the effective bid, mid and offer. Theses cannot be directly inputed. if (Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_BID.toInt())) == 1 || Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_MID.toInt())) == 1 || Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_OFFER.toInt())) == 1){ gptInfoTbl.destroy(); gptInfoUpdateTbl.destroy(); fieldNames.destroy(); formulaFieldNames.destroy(); //error_proc("CURVE PROCESS: Cannot Update Effective for Data Point " + gptName + "! Update not allowed!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } gptInfoTbl.destroy(); gptInfoUpdateTbl.destroy(); fieldNames.destroy(); formulaFieldNames.destroy(); Util.exitSucceed(); } }

### `getCurveInputDataFieldNames`

```java
public static Table getCurveInputDataFieldNames() throws OException
```

Retrieve OC Curve Input Data Point Field names and mapping information regarding their relationship to Endur/Findur Grid Point Data Fields. These names and information can be utilized when importing/exporting curve data to and from the database. OC Functions are licensed separately. You only get these if you license OC.

**Returns:** A table named "Curve Input Data Fields" containing the following columns: orien_name - The names used to specify the curve input data point fields for use in the building of OC curve table structures. endur_name - The names used to specify the columns that hold curve input data point field values as it appears in the Curve Input Data Table accessible through the Endur/Findur OpenJVS API (This same table can be viewed by selecting to view Curve Input Data for a specific curve loaded in Market Manager). endur_format_name - The names used to specify the columns that hold curve input data point field formats (i.e. DECIMAL, PERCENT, 32ND ~) as it appears in the Curve Input Data Table accessible through the Endur/Findur OpenJVS API. endur_prec_name - The names used to specify the columns that hold curve input data point field precision settings (i.e. 4 for 4 decimal places) as it appears in the Curve Input Data Table accessible through the Endur/Findur OpenJVS API. formula_field - An integer column that indicates whether the field can be used during the specification of a data point formula. A 0 (zero), indicates that the field cannot be specified within a formula. A 1 (one), indicates that the field can be specified within a formula. read_only - An integer column that indicates whether the field can be updated or is read-only. A 0 (zero), indicates that the field can be updated. A 1 (one), indicates that the field is read-only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_GetCurveInputDataFieldNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fieldNames, formulaFieldNames; int totalFields, totalFormulaFields; // Get the list of supported field names and their Endur index counterpart. // Get the Endur formatting and precision col names as well. fieldNames = ConnexCurve.getCurveInputDataFieldNames(); totalFields = fieldNames.getNumRows(); // Obtain a list of fields that are used by grid point formulas. formulaFieldNames = Table.tableNew("Formula Field Names"); formulaFieldNames.select(fieldNames, "oc_name, endur_name", "formula_field EQ 1"); totalFormulaFields = formulaFieldNames.getNumRows(); formulaFieldNames.sortCol(1); fieldNames.sortCol(1); } }

### `loadCurveDataLocally`

```java
public static Table loadCurveDataLocally(java.lang.String index_name, int input_output, java.lang.String date_seq, int data_type, int date, int bmo, int active_only, int use_formatting, java.lang.String msg) throws OException
```

Loads a data set for the specified curve without publishing modifications to shared memory. This allows the manipulation of curve data, without affecting other processes attached to the same copy of shared memory. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- index_name - The name of a curve currently configured in the database. The curve was configured using Endur/Findur Market Manager Functionality. An exact match, including case, must be supplied.
- input_output - An integer value representing whether the index's ( or curve's) input or output data is to be loaded. This value can be specified by using the enumeration OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA (=0) or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA(=1).
- date_seq - A string representing the desired date sequence (interval between points) of curve output data only. Typical inputs are "1m", "1y" or "Input"(Use the index's grid point sequence dictated by the current grid point configuration). Lots of data is produced when specifying a date sequence of "1d" for a index spanning 30 years (Approximately 11,000 records are returned).
- data_type - An integer value representing whether the index's ( or curve's) Universal or Closing Data is to be loaded. This value can be specified by using the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_UNIVERSAL (=2) or _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING (=1).
- date - A Julian date for a closing data set currently saved in the database. This argument is valid when retrieving closing data sets only as specified by the data_type argument.
- bmo - Specifies whether the Mid, Bid or Offer strip of curve output is to be returned when retrieving curve output data. This argument is valid when retrieving closing data sets only as specified by the data_type argument. This value can be specified by using the enumeration BMO_ENUMERATION.BMO_BID (=0), BMO_ENUMERATION.BMO_MID (=1) or BMO_ENUMERATION.BMO_OFFER (=2).
- active_only - Specifies whether data for all grid points or only active grid points is to returned. An active grid point is defined as a grid point that is currently used for curve calculation (See Endur Market Manager Documentation for further details.). This argument is valid when retrieving input data only as specified by the input_output argument.
- use_formatting - Specifies whether the returned output data is returned with default formatting or no formatting (raw). This argument is valid when retrieving output data only as specified by the input_output argument. A 1 (one) indicates that formatted numbers are to be returned. A 0 (zero) indicates that unformatted numbers are to be returned.
- msg - An error message that may have been generated during the retrieval of data. This message will contain error information when a null table is returned by the function.

**Returns:** A table with a structure consistent to that which is displayed when viewing the output or input data of a curve currently configured and saved using the Endur/Findur Market Manager functionality.

**Throws**
- OException

**AvsFunction:** OC_LoadCurveDataLocally

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName, date_sequence, errMsg = ""; Table gptTbl; int dataset_type, jd, data_type, active_flag, use_formatting_flag; // Get the current system date. jd = OCalendar.today(); // Specify the name of an index to load. // Must be a defined index (Market Manager). indexName = "LIBOR.USD"; // Specify the data set type Closing or Universal dataset_type = IDX_MARKET_DATA_TYPE_ENUM.IDX_MARKET_DATA_TYPE_UNIVERSAL.toInt(); // or _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING // Specify the data type (input or output) data_type = OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(); // or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA // For output, can specify the date sequence of the outputted data. // Default is "Input", which uses the defined grid point dates as the date sequence. // Other date sequences are specified as 1d, 1w, 1m ... date_sequence = "Input"; // Specify whether data is to be returned for all grid points including non-active // ones, or only active ones. active_flag = 1; // Active Only // Specify whether retrieved values are formatted using the default formatting // or come back raw (no formatting). use_formatting_flag = 0; // Use default formatting // Load the grid point info for the specified curve. // Using this function will only affect the local copy of shared memory of the process // (OC Engine/server) executing the call. All other processes will maintain the original curve // data. Note that the specification of the jd (julian date) is only pertinent when loading a closing // data set since these are saved by date. gptTbl = ConnexCurve.loadCurveDataLocally(indexName, data_type, date_sequence, dataset_type, jd, BMO_ENUMERATION.BMO_MID.toInt(), // or BMO_ENUMERATION.BMO_BID, BMO_ENUMERATION.BMO_OFFER active_flag, use_formatting_flag, errMsg); if (Table.isTableValid(gptTbl) == 0){ OConsole.oprint("\n" + errMsg); Util.exitFail(); } gptTbl.viewTable(); gptTbl.destroy(); } }

### `loadCurveDataLocally`

```java
public static Table loadCurveDataLocally(java.lang.String index_name, int input_output, java.lang.String date_seq, int data_type, int date, int bmo, int active_only, int use_formatting, java.lang.String msg, int errmsg_size) throws OException
```

Loads a data set for the specified curve without publishing modifications to shared memory. This allows the manipulation of curve data, without affecting other processes attached to the same copy of shared memory. OC Functions are licensed separately. You only get these if you license OC. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- index_name - The name of a curve currently configured in the database. The curve was configured using Endur/Findur Market Manager Functionality. An exact match, including case, must be supplied.
- input_output - An integer value representing whether the index's ( or curve's) input or output data is to be loaded. This value can be specified by using the enumeration OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA (=0) or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA(=1).
- date_seq - A string representing the desired date sequence (interval between points) of curve output data only. Typical inputs are "1m", "1y" or "Input"(Use the index's grid point sequence dictated by the current grid point configuration). Lots of data is produced when specifying a date sequence of "1d" for a index spanning 30 years (Approximately 11,000 records are returned).
- data_type - An integer value representing whether the index's ( or curve's) Universal or Closing Data is to be loaded. This value can be specified by using the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_UNIVERSAL (=2) or _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING (=1).
- date - A Julian date for a closing data set currently saved in the database. This argument is valid when retrieving closing data sets only as specified by the data_type argument.
- bmo - Specifies whether the Mid, Bid or Offer strip of curve output is to be returned when retrieving curve output data. This argument is valid when retrieving closing data sets only as specified by the data_type argument. This value can be specified by using the enumeration BMO_ENUMERATION.BMO_BID (=0), BMO_ENUMERATION.BMO_MID (=1) or BMO_ENUMERATION.BMO_OFFER (=2).
- active_only - Specifies whether data for all grid points or only active grid points is to returned. An active grid point is defined as a grid point that is currently used for curve calculation (See Endur Market Manager Documentation for further details.). This argument is valid when retrieving input data only as specified by the input_output argument.
- use_formatting - Specifies whether the returned output data is returned with default formatting or no formatting (raw). This argument is valid when retrieving output data only as specified by the input_output argument. A 1 (one) indicates that formatted numbers are to be returned. A 0 (zero) indicates that unformatted numbers are to be returned.
- msg - An error message that may have been generated during the retrieval of data. This message will contain error information when a null table is returned by the function.
- errmsg_size - Size or error message string. 256 by default.

**Returns:** A table with a structure consistent to that which is displayed when viewing the output or input data of a curve currently configured and saved using the Endur/Findur Market Manager functionality.

**Throws**
- OException

**AvsFunction:** OC_LoadCurveDataLocally

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName, date_sequence, errMsg = ""; Table gptTbl; int dataset_type, jd, data_type, active_flag, use_formatting_flag; // Get the current system date. jd = OCalendar.today(); // Specify the name of an index to load. // Must be a defined index (Market Manager). indexName = "LIBOR.USD"; // Specify the data set type Closing or Universal dataset_type = IDX_MARKET_DATA_TYPE_ENUM.IDX_MARKET_DATA_TYPE_UNIVERSAL.toInt(); // or _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING // Specify the data type (input or output) data_type = OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(); // or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA // For output, can specify the date sequence of the outputted data. // Default is "Input", which uses the defined grid point dates as the date sequence. // Other date sequences are specified as 1d, 1w, 1m ... date_sequence = "Input"; // Specify whether data is to be returned for all grid points including non-active // ones, or only active ones. active_flag = 1; // Active Only // Specify whether retrieved values are formatted using the default formatting // or come back raw (no formatting). use_formatting_flag = 0; // Use default formatting // Load the grid point info for the specified curve. // Using this function will only affect the local copy of shared memory of the process // (OC Engine/server) executing the call. All other processes will maintain the original curve // data. Note that the specification of the jd (julian date) is only pertinent when loading a closing // data set since these are saved by date. gptTbl = ConnexCurve.loadCurveDataLocally(indexName, data_type, date_sequence, dataset_type, jd, BMO_ENUMERATION.BMO_MID.toInt(), // or BMO_ENUMERATION.BMO_BID, BMO_ENUMERATION.BMO_OFFER active_flag, use_formatting_flag, errMsg); if (Table.isTableValid(gptTbl) == 0){ OConsole.oprint("\n" + errMsg); Util.exitFail(); } gptTbl.viewTable(); gptTbl.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, inputData; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Determine if the request is for Input or Output data. // if (curveData.getColNum(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_TAG.toInt())) > 0){ inputData = ConnexCurve.curveInputDataRetrieve(curveData); if (Table.isTableValid(inputData) == 0){ // Error is provided by data retrieve function. // error_proc("CURVE RETRIEVE: Could Not Retrieve Input Data for " + curveName + "!", //OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); // Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, outputData; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); outputData = ConnexCurve.curveOutputDataRetrieve(curveData); if (Table.isTableValid(outputData) == 0){ // Error is returned by the data retrieve function. } else if (outputData.getNumRows() > 0){ ConnexUtility.setReturnTable(outputData, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE.toInt()); } else { //error_proc("CURVE RETRIEVE: Could Not Retrieve Output Data for " + curveName + "!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newCurveTbl; // Obtain a default curve table. newCurveTbl = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Delete unneccessary columns. newCurveTbl.delCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORCEREFRESH_TAG.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData, errorLog; String curveName, errMsg; int curveId, totalErrors; curveData = ConnexCurve.defaultCurveToTable(OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(), -1); // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // Check for a Logged Error. totalErrors = ConnexUtility.numErrorsInErrorLog(); if (totalErrors > 0) { errorLog = ConnexUtility.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString(2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldName ; // get the field name for a given tag. fieldName = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG.toInt()); // To retrieve name for DataField tag use // fieldName = ConnexCurve.getCurveInputDataFieldName(int datafield_tag); // check if the field specified is a curve input field or a curve datapoint field. if (ConnexCurve.isFieldCurveInputField(fieldName) == 1 || ConnexCurve.isFieldCurveInputDataPointField(fieldName) == 1){ // check to see if the field is read only if (ConnexCurve.isCurveInputFieldReadOnly(fieldName) != 0){ // Input read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } else if(ConnexCurve.isFieldCurveOutputField(fieldName) != 0){ // check if a curve output field. // check to see if field is read only. if (ConnexCurve.isCurveOutputFieldReadOnly(fieldName) != 0){ // Output read only field OConsole.oprint ("\n " + fieldName + " is read only!! \n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fieldNameStr = ""; Table gptInfoTbl, gptInfoUpdateTbl, fieldNames, formulaFieldNames; gptInfoTbl = Table.tableNew(); gptInfoUpdateTbl = Table.tableNew(); fieldNames = Table.tableNew(); formulaFieldNames = Table.tableNew(); // Check for the specification of the effective bid, mid and offer. Theses cannot be directly inputed. if (Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_BID.toInt())) == 1 || Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_MID.toInt())) == 1 || Str.iEqual(fieldNameStr, ConnexCurve.getCurveInputDataFieldName( OC_CURVE_INPUT_DATA_FIELDS_ENUM.OC_CURVE_DATAFIELD_EFFECTIVE_OFFER.toInt())) == 1){ gptInfoTbl.destroy(); gptInfoUpdateTbl.destroy(); fieldNames.destroy(); formulaFieldNames.destroy(); //error_proc("CURVE PROCESS: Cannot Update Effective for Data Point " + gptName + "! Update not allowed!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } gptInfoTbl.destroy(); gptInfoUpdateTbl.destroy(); fieldNames.destroy(); formulaFieldNames.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fieldNames, formulaFieldNames; int totalFields, totalFormulaFields; // Get the list of supported field names and their Endur index counterpart. // Get the Endur formatting and precision col names as well. fieldNames = ConnexCurve.getCurveInputDataFieldNames(); totalFields = fieldNames.getNumRows(); // Obtain a list of fields that are used by grid point formulas. formulaFieldNames = Table.tableNew("Formula Field Names"); formulaFieldNames.select(fieldNames, "oc_name, endur_name", "formula_field EQ 1"); totalFormulaFields = formulaFieldNames.getNumRows(); formulaFieldNames.sortCol(1); fieldNames.sortCol(1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName, date_sequence, errMsg = ""; Table gptTbl; int dataset_type, jd, data_type, active_flag, use_formatting_flag; // Get the current system date. jd = OCalendar.today(); // Specify the name of an index to load. // Must be a defined index (Market Manager). indexName = "LIBOR.USD"; // Specify the data set type Closing or Universal dataset_type = IDX_MARKET_DATA_TYPE_ENUM.IDX_MARKET_DATA_TYPE_UNIVERSAL.toInt(); // or _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING // Specify the data type (input or output) data_type = OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_INPUT_DATA.toInt(); // or OC_CURVE_DATA_TYPES_ENUM.OC_CURVE_OUTPUT_DATA // For output, can specify the date sequence of the outputted data. // Default is "Input", which uses the defined grid point dates as the date sequence. // Other date sequences are specified as 1d, 1w, 1m ... date_sequence = "Input"; // Specify whether data is to be returned for all grid points including non-active // ones, or only active ones. active_flag = 1; // Active Only // Specify whether retrieved values are formatted using the default formatting // or come back raw (no formatting). use_formatting_flag = 0; // Use default formatting // Load the grid point info for the specified curve. // Using this function will only affect the local copy of shared memory of the process // (OC Engine/server) executing the call. All other processes will maintain the original curve // data. Note that the specification of the jd (julian date) is only pertinent when loading a closing // data set since these are saved by date. gptTbl = ConnexCurve.loadCurveDataLocally(indexName, data_type, date_sequence, dataset_type, jd, BMO_ENUMERATION.BMO_MID.toInt(), // or BMO_ENUMERATION.BMO_BID, BMO_ENUMERATION.BMO_OFFER active_flag, use_formatting_flag, errMsg); if (Table.isTableValid(gptTbl) == 0){ OConsole.oprint("\n" + errMsg); Util.exitFail(); } gptTbl.viewTable(); gptTbl.destroy(); } }
```

## Provenance

Embedded pages: `ConnexCurve.html`, `ConnexCurve_1.html`
