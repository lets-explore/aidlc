# DataSeries

**Package:** `com.olf.openjvs.DataSeries`  
**Kind:** class  
**Declaration:** `public class DataSeries extends java.lang.Object`

A class to manipulate Data Series

## Constructors

### `DataSeries`

```java
public DataSeries()
```

No description documented.

## Methods

### `updateName`

```java
public static int updateName(int ID, java.lang.String new_name) throws com.olf.openjvs.OException
```

Given the ID of a Data Series, updates its name MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- ID - ID of Data Series
- new_name - New name for the Data Series

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** DATA_SERIES_UpdateDataSeriesNameById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `updateName`

```java
public static int updateName(java.lang.String old_name, java.lang.String new_name) throws com.olf.openjvs.OException
```

Given the current name of a Data Series, updates its name MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- old_name - Current name of a Data Series
- new_name - New name for the Data Series

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** DATA_SERIES_UpdateDataSeriesNameByOldName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `updateDescription`

```java
public static int updateDescription(int ID, java.lang.String description) throws com.olf.openjvs.OException
```

Given the ID of a Data Series, updates its description MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- ID -
- description - New description for the Data Series

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_UpdateDataSeriesDescById

### `updateDescription`

```java
public static int updateDescription(java.lang.String name, java.lang.String description) throws com.olf.openjvs.OException
```

Given the name of a Data Series, updates its description MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name -
- description - New description for the Data Series

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** DATA_SERIES_UpdateDataSeriesDescByName

### `create`

```java
public static int create(java.lang.String name, java.lang.String description) throws com.olf.openjvs.OException
```

Creates a new Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of the Data Series
- description - Description for the Data Series

**Returns:** Data Series ID

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_CreateDataSeriesHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, DATA_SERIES_TYPE_ENUM type) throws com.olf.openjvs.OException
```

Creates a new Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of the Data Series
- description - Description for the Data Series
- type - The type of the Data Series either SIMPLE or FORMULA. TYPE DATA_SERIES_TYPE_ENUM

**Returns:** Data Series ID

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_CreateDataSeriesHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, DATA_SERIES_TYPE_ENUM type, java.lang.String default_timezone) throws com.olf.openjvs.OException
```

Creates a new Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of the Data Series
- description - Description for the Data Series
- type - The type of the Data Series either SIMPLE or FORMULA. TYPE DATA_SERIES_TYPE_ENUM
- default_timezone - Default Time Zone

**Returns:** Data Series ID

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_CreateDataSeriesHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, DATA_SERIES_TYPE_ENUM type, java.lang.String default_timezone, java.lang.String default_unit) throws com.olf.openjvs.OException
```

Creates a new Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of the Data Series
- description - Description for the Data Series
- type - The type of the Data Series either SIMPLE or FORMULA. TYPE DATA_SERIES_TYPE_ENUM
- default_timezone - Default Time Zone
- default_unit - Default Unit

**Returns:** Data Series ID

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_CreateDataSeriesHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, DATA_SERIES_TYPE_ENUM type, java.lang.String default_timezone, java.lang.String default_unit, com.olf.openjvs.Table ds_info_table) throws com.olf.openjvs.OException
```

Creates a new Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of the Data Series
- description - Description for the Data Series
- type - The type of the Data Series either SIMPLE or FORMULA. TYPE DATA_SERIES_TYPE_ENUM
- default_timezone - Default Time Zone
- default_unit - Default Unit of Measure
- ds_info_table - Data Series Info Table

**Returns:** Data Series ID

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_CreateDataSeriesHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); int ds1 = DataSeries.create("example simple ds 1", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE, "EST", "MWH"); int ds2 = DataSeries.create("example simple ds 2", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE, "PST"); int ds3 = DataSeries.create("example simple ds 3", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE); int ds4 = DataSeries.create("example formula ds 4", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA, "PST", "MWD"); int ds5 = DataSeries.create("example formula ds 5", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA, "EST"); int ds6 = DataSeries.create("example formula ds 6", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); Table vars = DataSeries.createFormulaVarsTables(); int ds7 = DataSeries.create("example formula ds 7", "", vars, "", "CST", "KWH"); int ds8 = DataSeries.create("example formula ds 8", "", vars, "", "BST"); int ds9 = DataSeries.create("example formula ds 9", "", vars, ""); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, com.olf.openjvs.Table variables, java.lang.String formula) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, com.olf.openjvs.Table variables, java.lang.String formula, java.lang.String default_timezone) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, com.olf.openjvs.Table variables, java.lang.String formula, java.lang.String default_timezone, java.lang.String default_unit) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `create`

```java
public static int create(java.lang.String name, java.lang.String description, com.olf.openjvs.Table variables, java.lang.String formula, java.lang.String default_timezone, java.lang.String default_unit, com.olf.openjvs.Table ds_info_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updateFormula`

```java
public static int updateFormula(java.lang.String name, com.olf.openjvs.Table variables, java.lang.String formula) throws com.olf.openjvs.OException
```

Update a formula Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- name - Name of formula Data Series to update
- variables - Table of input variables. This table must contain two columns. The first column contains the variable name and must be of the form DS#. The second column contains either the input Data Series Name or the input Data Series ID.
- formula - Formula text. This must be a valid formula containing an assignment to ds_output.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_UpdateDataSeriesFormulaByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesCreateFormula implements IScript { static int firstDayOfNextMonth = -1, SECONDS_IN_HOUR = 3600; public void execute(IContainerContext context) throws OException { double ds1Vals[] = {1., 2., 3.}; double ds2Vals[] = {.4, .5, .6}; OConsole.oprint("ExampleDataSeriesCreateFormula started.\n"); firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int ds1Id = CreateThreeHourDataSeries("example simple ds 1", "ds1 - 3 hours", ds1Vals); int ds2Id = CreateThreeHourDataSeries("example simple ds 2", "ds2 - 3 hours", ds2Vals); Table vars = DataSeries.createFormulaVarsTables(); vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setInt(2, 1, ds1Id); vars.setString(1, 2, "DS2"); vars.setInt(2, 2, ds2Id); // create a formula data series that adds two data series - expect 1.4, 2.5, 3.6 int formulaId = DataSeries.create("example formula", "formula to add two data series", vars, "ds_output = DS1 + DS2;"); Table ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula"); ds.viewTable(); // update the formula by id - expect 5.0, 7.0, 9.0/ vars.setInt(2, 1, ds2Id); // col, row vars.setInt(2, 2, ds1Id); DataSeries.updateFormula(formulaId, vars, "ds_output = DS1 * 10.0 + DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by id"); ds.viewTable(); // update the formula by name - expect 2.5, 4.0, 5.0 vars = DataSeries.createFormulaVarsTables(0); // false is ds by name vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setString(2, 1, "example simple ds 1"); vars.setString(1, 2, "DS2"); vars.setString(2, 2, "example simple ds 2"); DataSeries.updateFormula("example formula", vars, "ds_output = DS1/DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by name"); ds.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormula finished.\n"); } // Create a 3 hour data series starting on first day of next month with the specified 3 values private int CreateThreeHourDataSeries(String name, String description, double[] vals) throws OException { int dsId = DataSeries.create(name, description); // this will initialize the columns Table ds = DataSeries.retrieve(IdToIdTable(dsId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.clearRows(); ds.addNumRows(3); for (int row = 1; row <= 3; row++) { ODateTime dateTime = new ODateTime(firstDayOfNextMonth, 0); ds.setInt(1, row, firstDayOfNextMonth); dateTime.setTime((row-1)*SECONDS_IN_HOUR); ds.setDateTime(2, row, dateTime); dateTime.setTime(row*SECONDS_IN_HOUR); ds.setDateTime(3, row, dateTime); ds.setDouble(4, row, vals[row-1]); } DataSeries.save(ds); ds.destroy(); return dsId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `updateFormula`

```java
public static int updateFormula(int ID, com.olf.openjvs.Table variables, java.lang.String formula) throws com.olf.openjvs.OException
```

Update a formula Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- ID - ID of formula Data Series to update
- variables - Table of input variables. This table must contain two columns. The first column contains the variable name and must be of the form DS#. The second column contains either the input Data Series Name or the input Data Series ID.
- formula - Formula text. This must be a valid formula containing an assignment to ds_output.

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_UpdateDataSeriesFormulaById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesCreateFormula implements IScript { static int firstDayOfNextMonth = -1, SECONDS_IN_HOUR = 3600; public void execute(IContainerContext context) throws OException { double ds1Vals[] = {1., 2., 3.}; double ds2Vals[] = {.4, .5, .6}; OConsole.oprint("ExampleDataSeriesCreateFormula started.\n"); firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int ds1Id = CreateThreeHourDataSeries("example simple ds 1", "ds1 - 3 hours", ds1Vals); int ds2Id = CreateThreeHourDataSeries("example simple ds 2", "ds2 - 3 hours", ds2Vals); Table vars = DataSeries.createFormulaVarsTables(); vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setInt(2, 1, ds1Id); vars.setString(1, 2, "DS2"); vars.setInt(2, 2, ds2Id); // create a formula data series that adds two data series - expect 1.4, 2.5, 3.6 int formulaId = DataSeries.create("example formula", "formula to add two data series", vars, "ds_output = DS1 + DS2;"); Table ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula"); ds.viewTable(); // update the formula by id - expect 5.0, 7.0, 9.0/ vars.setInt(2, 1, ds2Id); // col, row vars.setInt(2, 2, ds1Id); DataSeries.updateFormula(formulaId, vars, "ds_output = DS1 * 10.0 + DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by id"); ds.viewTable(); // update the formula by name - expect 2.5, 4.0, 5.0 vars = DataSeries.createFormulaVarsTables(0); // false is ds by name vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setString(2, 1, "example simple ds 1"); vars.setString(1, 2, "DS2"); vars.setString(2, 2, "example simple ds 2"); DataSeries.updateFormula("example formula", vars, "ds_output = DS1/DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by name"); ds.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormula finished.\n"); } // Create a 3 hour data series starting on first day of next month with the specified 3 values private int CreateThreeHourDataSeries(String name, String description, double[] vals) throws OException { int dsId = DataSeries.create(name, description); // this will initialize the columns Table ds = DataSeries.retrieve(IdToIdTable(dsId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.clearRows(); ds.addNumRows(3); for (int row = 1; row <= 3; row++) { ODateTime dateTime = new ODateTime(firstDayOfNextMonth, 0); ds.setInt(1, row, firstDayOfNextMonth); dateTime.setTime((row-1)*SECONDS_IN_HOUR); ds.setDateTime(2, row, dateTime); dateTime.setTime(row*SECONDS_IN_HOUR); ds.setDateTime(3, row, dateTime); ds.setDouble(4, row, vals[row-1]); } DataSeries.save(ds); ds.destroy(); return dsId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `delete`

```java
public static int delete(com.olf.openjvs.Table table) throws com.olf.openjvs.OException
```

Deletes Data Series. If any of the specified Data Series can't be deleted, the provided table is returned with columns ds_name, deal_tracking_num, reference, ds_header_id. Table is sorted by Data Series name, then by Deal Tracking Number. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- table - Table of either Data Series Names or Data Series IDs

**Returns:** If deletion can't happen due to a data series being used on a deal, an exception will occur. An exception will occur if the "Modify Data Series Mgmt Desktop" security right (ID 2002301) is not present. An exception will occur if the Data Series name or ID is not found.

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_DeleteHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `delete`

```java
public static int delete(com.olf.openjvs.Table table, com.olf.openjvs.Table blocking_deals) throws com.olf.openjvs.OException
```

Deletes a Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- table - Table of either Data Series Names or Data Series IDs
- blocking_deals - Table to return information on deals that block deletion of a Data Series

**Returns:** If deletion can't happen due to a data series being used on a deal, an exception will occur and the deal will be returned in blocking_deals table. An exception will occur if the "Modify Data Series Mgmt Desktop" security right (ID 2002301) is not present. An exception will occur if the Data Series name or ID is not found.

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_DeleteHeader

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names) throws com.olf.openjvs.OException
```

Exports entire time range of a Data Series in CSV format with the specified granularity and time zone of GMT MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFileNoDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names, DS_GRANULARITY_ENUM granularity) throws com.olf.openjvs.OException
```

Exports entire time range of a Data Series in CSV format with a granularity of 1 hour and time zone of GMT MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export
- granularity - The granularity of exported Data Series. Type DS_GRANULARITY_ENUM

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFileNoDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names, DS_GRANULARITY_ENUM granularity, java.lang.String time_zone) throws com.olf.openjvs.OException
```

Exports entire time range of a Data Series in CSV format with a granularity of 1 hour and time zone of GMT MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export
- granularity - The granularity of exported Data Series. Type DS_GRANULARITY_ENUM
- time_zone -

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFileNoDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names, DS_GRANULARITY_ENUM granularity, java.lang.String time_zone, DS_DISPLAY_MODE_ENUM rateQuantityFlag) throws com.olf.openjvs.OException
```

Exports entire time range of a Data Series in CSV format with a granularity of 1 hour and time zone of GMT MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export
- granularity - The granularity of exported Data Series. Type DS_GRANULARITY_ENUM
- time_zone -
- rateQuantityFlag -

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFileNoDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names, DS_GRANULARITY_ENUM granularity, int gmt_start_date, int gmt_end_date, java.lang.String time_zone) throws com.olf.openjvs.OException
```

Exports the data from start date to end date (inclusive) of a Data Series in CSV format with the specified granularity and time zone. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export
- granularity - The granularity of exported Data Series. Type DS_GRANULARITY_ENUM
- gmt_start_date - The start date of the data to export (inclusive) in GMT
- gmt_end_date - The ending date of the data to export (inclusive) in GMT
- time_zone - The name of the time zone for the exported data.

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `exportToFile`

```java
public static int exportToFile(java.lang.String file_path_and_name, com.olf.openjvs.Table names, DS_GRANULARITY_ENUM granularity, int gmt_start_date, int gmt_end_date, java.lang.String time_zone, DS_DISPLAY_MODE_ENUM rateQuantityFlag) throws com.olf.openjvs.OException
```

Exports the data from start date to end date (inclusive) of a Data Series in CSV format with the specified granularity and time zone. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to contain the exported data
- names - Table of Data Series names or IDs to export
- granularity - The granularity of exported Data Series. Type DS_GRANULARITY_ENUM
- gmt_start_date - The start date of the data to export (inclusive) in GMT
- gmt_end_date - The ending date of the data to export (inclusive) in GMT
- time_zone - The name of the time zone for the exported data.
- rateQuantityFlag - Whether data is represented as Rate or Quantity. Type DS_DISPLAY_MODE_ENUM

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to export the data.

**AvsFunction:** SCRIPT_DATA_SERIES_ExportToFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `importFromFile`

```java
public static int importFromFile(java.lang.String file_path_and_name) throws com.olf.openjvs.OException
```

Imports a Data Series from a CSV file. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to import

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DATA_SERIES_ImportFromFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `importFromFile`

```java
public static int importFromFile(java.lang.String file_path_and_name, com.olf.openjvs.Table results) throws com.olf.openjvs.OException
```

Imports a Data Series from a CSV file. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to import
- results -

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DATA_SERIES_ImportFromFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `importFromFile`

```java
public static int importFromFile(java.lang.String file_path_and_name, com.olf.openjvs.Table results, boolean clear) throws com.olf.openjvs.OException
```

Imports a Data Series from a CSV file. If provided, the results table is returned with 2 columns the ds_name (string) and records(int) and a row for each imported Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- file_path_and_name - Name of the file to import
- results - Table containing the results of the import.
- clear -

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DATA_SERIES_ImportFromFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); Boolean replace = true; DataSeries.importFromFile("EPT Hourly export.csv", results, replace); replace = false; DataSeries.importFromFile("EPT Hourly export.csv", results, replace); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }

### `retrieveMappedDeals`

```java
public static com.olf.openjvs.Table retrieveMappedDeals(com.olf.openjvs.Table dataSeries) throws com.olf.openjvs.OException
```

Returns a table of deals using Data Series. Columns are ds_name, deal_num, reference, ds_header_id MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- dataSeries - Table containing either Data Series names or IDs.

**Returns:** Table of deals using Data Series. Columns are Data Series ID, Data Series Name, Deal Number, Deal Reference.

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to retrieve the information.

**AvsFunction:** SCRIPT_DATA_SERIES_retrieveMappedDeals

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesRetrieveMappedDealsDeleteWithBlockingTable implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { String dsName1 = "Data Series 1"; String dsName2 = "Data Series 2"; String tranReference = "Data Series Example Tran"; Transaction tran1 = null; Transaction tran2 = null; Table tDataSeriesNames = Table.tableNew("data series names"); Table blocking = Table.tableNew("blocking"); OConsole.oprint("Data Series example stated.\n"); try { int dsID1 = DataSeries.create(dsName1, ""); int dsID2 = DataSeries.create(dsName2, ""); int firstDay = OCalendar.getEOM(OCalendar.today()) + 1; int lastDay = OCalendar.getSOM(firstDay); tran1 = CreatePowerDeal(tranReference, firstDay, lastDay); tran2 = CreatePowerDeal(tranReference, firstDay, lastDay); AddDataSeriesToDeal(tran1, "Scheduled", dsID1, 1.0); AddDataSeriesToDeal(tran2, "Scheduled", dsID1, 1.0); tran1.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran2.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tDataSeriesNames.addCol("name", COL_TYPE_ENUM.COL_STRING); tDataSeriesNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 +")"); Table mappedDeals = DataSeries.retrieveMappedDeals(tDataSeriesNames); mappedDeals.viewTable(); int numberMappedRows = mappedDeals.getNumRows(); if (numberMappedRows != 2) { OConsole.oprint("Mapped deals table has " + numberMappedRows + " it should have 2.\n"); } else { if (!mappedDeals.getString("ds_name", 1).equals(dsName1) || !mappedDeals.getString("ds_name", 2).equals(dsName1)) { OConsole.oprint("Mapped deals table has wrong Data Series.\n"); } else { OConsole.oprint("Mapped deals table is correct.\n"); try { DataSeries.delete(tDataSeriesNames, blocking); } catch (OException oe) { blocking.viewTable(); } if (blocking.getNumRows() == 0) { OConsole.oprint("Data Series deletion was not blocked by mapped deals, this is an error.\n"); } else { OConsole.oprint("Data Series deletion was blocked by mapped deals, this is the correct behavior.\n"); } } } } finally { if (tran1 != null) { tran1.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED); } if (tran2 != null) { tran2.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED); } DataSeries.delete(tDataSeriesNames); } OConsole.oprint("Data Series example completed.\n"); } private void AddDataSeriesToDeal(Transaction tran, String volumeType, int dsId, double multiplier) throws OException { try { tran.groupAdd(TRANF_GROUP.TRANF_GROUP_DATA_SERIES, side0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT); tran.setField(TRANF_FIELD.TRANF_DS_HEADER_ID, side0, "", dsId, 0); tran.setField(TRANF_FIELD.TRANF_DS_HEADER_VERSION_NUM, side0, "", 1, 0); tran.setField(TRANF_FIELD.TRANF_DS_MULTIPLIER, side0, "", Double.toString(multiplier), 0); tran.setField(TRANF_FIELD.TRANF_DS_VOLUME_TYPE, side0, "", volumeType, 0); OConsole.oprint("Data Series added to deal.\n"); } catch (Exception e) { OConsole.oprint("Error adding Data Series to deal: " + e.toString() + ".\n"); throw new OException(e.toString()); } } // create a power deal with the given dates private Transaction CreatePowerDeal(String reference, int startDate, int endDate) throws OException { Transaction tran = null; tran = new Transaction(INS_TYPE_ENUM.power_phys); tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); tran.setField(TRANF_FIELD.TRANF_START_DATE.toInt(), 0, "", OCalendar.formatJd(startDate)); tran.setField(TRANF_FIELD.TRANF_MAT_DATE.toInt(), 0, "", OCalendar.formatJd(endDate)); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT, 2)); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_EXTERNAL_BUNIT, 2)); // Column 2 is the BA/TR string whereas column 3 is the actual location name tran.setField(TRANF_FIELD.TRANF_POR_LOCATION, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_POR_LOCATION, 3)); tran.setField(TRANF_FIELD.TRANF_TIME_ZONE, 0, "", "GMT"); OConsole.oprint("Power Deal with reference \"" + reference + "\" created with date range " + OCalendar.formatJd(startDate) + " - " + OCalendar.formatJd(endDate) + "\n"); return tran; } // return the first value from the picklist for the specified field private String GetFirstValueOfField(Transaction tran, TRANF_FIELD field, int colnum) throws OException { Table validationList = tran.getValidationList(field); String firstValue = ""; try { if (validationList.getNumRows() <= 0) throw new OException("Error generating Tran Schedule data"); firstValue = validationList.getNumRows() > 0 ? validationList.getString(colnum, 1) : ""; } catch (OException oe) { throw oe; } finally { validationList.destroy(); } return firstValue; } }

### `retrieve`

```java
public static com.olf.openjvs.Table retrieve(com.olf.openjvs.Table table, DS_GRANULARITY_ENUM granularity, int startDate, int endDate) throws com.olf.openjvs.OException
```

Given a table of Data Series IDs or names, and a date range, returns a table of Data Series with dates between startDate and endDate (inclusive) as rates in the specified granularity in GMT. Returned table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series Name" (double). The fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth through the last columns are named for the Data Series they contain. The Data Series Name columns are in alphabetical order.Empty cells are returned with a value of Util.DOUBLE_BLANK (1e-32) MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- table - Table containing Data Series Header IDs or Names
- granularity - DS_GRANULARITY_ENUM
- startDate - starting date in GMT of the data to be returned
- endDate - ending date in GMT of the data to be returned

**Returns:** on success a table, on failure NULL

**Throws**
- com.olf.openjvs.OException - OException, on an abnormal failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); // retrieve data as 30 minute Quantities in EPT Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, startDate, endDate, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); marchQuantity.setTableTitle("EPT Quantity - Retrieved expect 2.5, 2.5 to 23.5, 23.5 then 10 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchQuantity.viewTable(); marchQuantity.setDouble(dsName, 1, 2.0); marchQuantity.setDouble(dsName, 2, 2.0); // save quantity data with first hour changed from 5, to 4 DataSeries.save(marchQuantity, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); marchEPT.setTableTitle("EPT - Retrieved expect 4, 6 to 47 then 5 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); for (int row = 1; row <= marchEPT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchEPT.setDouble(dsName, row, row - 1.0); } // save data in EPT DataSeries.save(marchEPT, "EPT"); // retrieve data in GMT marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - Retrieved after EPT save expect 0 to 4 then 0 to 42"); marchGMT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `retrieve`

```java
public static com.olf.openjvs.Table retrieve(com.olf.openjvs.Table table, DS_GRANULARITY_ENUM granularity, int startDate, int endDate, java.lang.String timeZone) throws com.olf.openjvs.OException
```

Given a table of Data Series IDs or names, and a date range, returns a table of Data Series with dates between startDate and endDate (inclusive) as rates in the specified granularity in GMT. Returned table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series Name" (double). The fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth through the last columns are named for the Data Series they contain. The Data Series Name columns are in alphabetical order.Empty cells are returned with a value of Util.DOUBLE_BLANK (1e-32) MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- table - Table containing Data Series Header IDs or Names
- granularity - DS_GRANULARITY_ENUM
- startDate - starting date in GMT of the data to be returned
- endDate - ending date in GMT of the data to be returned
- timeZone - time zone for the returned data

**Returns:** on success a table, on failure NULL

**Throws**
- com.olf.openjvs.OException - OException, on an abnormal failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); // retrieve data as 30 minute Quantities in EPT Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, startDate, endDate, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); marchQuantity.setTableTitle("EPT Quantity - Retrieved expect 2.5, 2.5 to 23.5, 23.5 then 10 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchQuantity.viewTable(); marchQuantity.setDouble(dsName, 1, 2.0); marchQuantity.setDouble(dsName, 2, 2.0); // save quantity data with first hour changed from 5, to 4 DataSeries.save(marchQuantity, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); marchEPT.setTableTitle("EPT - Retrieved expect 4, 6 to 47 then 5 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); for (int row = 1; row <= marchEPT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchEPT.setDouble(dsName, row, row - 1.0); } // save data in EPT DataSeries.save(marchEPT, "EPT"); // retrieve data in GMT marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - Retrieved after EPT save expect 0 to 4 then 0 to 42"); marchGMT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `retrieve`

```java
public static com.olf.openjvs.Table retrieve(com.olf.openjvs.Table table, DS_GRANULARITY_ENUM granularity, int startDate, int endDate, java.lang.String timeZone, DS_DISPLAY_MODE_ENUM rateQuantityFlag) throws com.olf.openjvs.OException
```

Given a table of Data Series IDs or names, and a date range, returns a table of Data Series with dates between startDate and endDate (inclusive) as rates in the specified granularity and time zone. Returned table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series Name" (double). The fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth through the last columns are named for the Data Series they contain. The Data Series Name columns are in alphabetical order.Empty cells are returned with a value of Util.DOUBLE_BLANK (1e-32) MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- table - Table containing Data Series Header IDs or Names
- granularity - DS_GRANULARITY_ENUM
- startDate - starting date in timeZone of the data to be returned
- endDate - ending date in timeZone of the data to be returned
- timeZone - time zone for the returned data
- rateQuantityFlag - DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE or DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY

**Returns:** on success a table, on failure NULL

**Throws**
- com.olf.openjvs.OException - OException, on an abnormal failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); // retrieve data as 30 minute Quantities in EPT Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, startDate, endDate, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); marchQuantity.setTableTitle("EPT Quantity - Retrieved expect 2.5, 2.5 to 23.5, 23.5 then 10 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchQuantity.viewTable(); marchQuantity.setDouble(dsName, 1, 2.0); marchQuantity.setDouble(dsName, 2, 2.0); // save quantity data with first hour changed from 5, to 4 DataSeries.save(marchQuantity, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); marchEPT.setTableTitle("EPT - Retrieved expect 4, 6 to 47 then 5 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); for (int row = 1; row <= marchEPT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchEPT.setDouble(dsName, row, row - 1.0); } // save data in EPT DataSeries.save(marchEPT, "EPT"); // retrieve data in GMT marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - Retrieved after EPT save expect 0 to 4 then 0 to 42"); marchGMT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `retrieve`

```java
public static com.olf.openjvs.Table retrieve(com.olf.openjvs.Table table, DS_GRANULARITY_ENUM granularity, int startDate, int endDate, java.lang.String timeZone, DS_DISPLAY_MODE_ENUM rateQuantityFlag, int dayStartTime) throws com.olf.openjvs.OException
```

Given a table of Data Series IDs or names, and a date range, returns a table of Data Series with dates between startDate and endDate (inclusive) in the specified granularity and time zone. Data Series will be returned as either Rate or Quantity depending on the rateQuantityFlag. Returned table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series Name" (double). The fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth through the last columns are named for the Data Series they contain. The Data Series Name columns are in alphabetical order.Empty cells are returned with a value of Util.DOUBLE_BLANK (1e-32) MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- table - Table containing Data Series Header IDs or Names
- granularity - DS_GRANULARITY_ENUM
- startDate - starting date in timeZone of the data to be returned
- endDate - ending date in timeZone of the data to be returned
- timeZone - time zone for the returned data
- rateQuantityFlag - DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE or DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY
- dayStartTime - Hour on which a day starts - defaults to 0 which corresponds to midnight

**Returns:** on success a table, on failure NULL

**Throws**
- com.olf.openjvs.OException - OException, on an abnormal failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); // retrieve data as 30 minute Quantities in EPT Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, startDate, endDate, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); marchQuantity.setTableTitle("EPT Quantity - Retrieved expect 2.5, 2.5 to 23.5, 23.5 then 10 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchQuantity.viewTable(); marchQuantity.setDouble(dsName, 1, 2.0); marchQuantity.setDouble(dsName, 2, 2.0); // save quantity data with first hour changed from 5, to 4 DataSeries.save(marchQuantity, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); marchEPT.setTableTitle("EPT - Retrieved expect 4, 6 to 47 then 5 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); for (int row = 1; row <= marchEPT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchEPT.setDouble(dsName, row, row - 1.0); } // save data in EPT DataSeries.save(marchEPT, "EPT"); // retrieve data in GMT marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - Retrieved after EPT save expect 0 to 4 then 0 to 42"); marchGMT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `isLicensed`

```java
public static int isLicensed() throws com.olf.openjvs.OException
```

Checks to see if Data Series is licensed MINIMUM_SYSTEM_VERSION: V19

**Returns:** if Licensed 1 otherwise 0

**Throws**
- com.olf.openjvs.OException - If unlicensed an exception is generated

**AvsFunction:** SCRIPT_DATA_SERIES_IsFunctionalityAvailable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExampleIsLicensed implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleIsLicensed started.\n"); try { DataSeries.isLicensed(); OConsole.oprint("DataSeries is licensed.\n"); } catch (OException oe) { OConsole.oprint("DataSeries is not licensed.\n"); OConsole.oprint(oe.getMessage()); OConsole.oprint("\n"); } OConsole.oprint("DataSeriesExampleIsLicensed is finished.\n"); } }

### `createFormulaVarsTables`

```java
public static com.olf.openjvs.Table createFormulaVarsTables() throws com.olf.openjvs.OException
```

Create a variables table for use in passing the list of input Data Series to the create and update formula methods. The table is created with two columns. The first column contains the variable name and must be in the form DS#. The second column contains the input Data Series ID. MINIMUM_SYSTEM_VERSION: V19

**Returns:** table

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_CreateFormulaVarsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.DataSeries.*; public class ExampleDataSeriesCreateFormulaVarsTables implements IScript { public void execute(IContainerContext context) throws OException { int dsIdColIsInt = 0; OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables started.\n"); // By default, second column is an integer Data Series id column Table table = DataSeries.createFormulaVarsTables(); table.viewTable(); // Set flag to make second column a string Data Series name column table = DataSeries.createFormulaVarsTables(dsIdColIsInt); table.setTableTitle("vars with names"); table.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables finished.\n"); } }

### `createFormulaVarsTables`

```java
public static com.olf.openjvs.Table createFormulaVarsTables(int dsIdColIsInt) throws com.olf.openjvs.OException
```

Create a variables table for use in passing the list of input Data Series to the create and update formula methods. The table is created with two columns. The first column contains the variable name and must be in the form DS#. The second column contains the input Data Series ID or Data Series Name depending on the dsIdColIsInt parameter. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- dsIdColIsInt - Flag for type of second column in table - 0 is a Data Series name column (STRING), 1 is a Data Series ID column (int)

**Returns:** table

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_CreateFormulaVarsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.DataSeries.*; public class ExampleDataSeriesCreateFormulaVarsTables implements IScript { public void execute(IContainerContext context) throws OException { int dsIdColIsInt = 0; OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables started.\n"); // By default, second column is an integer Data Series id column Table table = DataSeries.createFormulaVarsTables(); table.viewTable(); // Set flag to make second column a string Data Series name column table = DataSeries.createFormulaVarsTables(dsIdColIsInt); table.setTableTitle("vars with names"); table.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables finished.\n"); } }

### `retrieveFormula`

```java
public static com.olf.openjvs.Table retrieveFormula(com.olf.openjvs.Table dsIdsOrNames) throws com.olf.openjvs.OException
```

Given a table of Data Series IDs or names this method will retrieve the formula text and input variables. It will return one row for each Data Series specified containing the Data Series Id, the formula text and a table of input variables. The returned table format is ds_header_id (int), ds_formula_string (string) and ds_formula_variables (table). The table format of the ds_formula_variables table is variableName (string) and dataSeriesId (int). MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- dsIdsOrNames - Table containing Data Series Header IDs or Names

**Returns:** on success a table, on failure NULL

**Throws**
- com.olf.openjvs.OException - OException, on an abnormal failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetFormula

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesRetrieveFormula implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesRetrieveFormula started.\n"); int ds1Id = DataSeries.create("example simple ds 1", ""); int ds2Id = DataSeries.create("example simple ds 2", ""); Table vars = DataSeries.createFormulaVarsTables(); vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setInt(2, 1, ds1Id); vars.setString(1, 2, "DS2"); vars.setInt(2, 2, ds2Id); int formulaId = DataSeries.create("example formula", "formula to add two data series", vars, "ds_output = DS1 + DS2;"); Table formulaData = DataSeries.retrieveFormula(IdToIdTable(formulaId)); formulaData.setTableName("retrieved formula data"); formulaData.viewTable(); OConsole.oprint("ExampleDataSeriesRetrieveFormula finished.\n"); } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `clear`

```java
public static int clear(com.olf.openjvs.Table dsIdsOrNames) throws com.olf.openjvs.OException
```

Clear all Data Series details for the Data Series specified by the table of Data Series Ids or table of Data Series names. After clearing the details the Data Series will be saved in the database. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- dsIdsOrNames - Table of Data Series names or IDs to clear

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to clear the details.

**AvsFunction:** SCRIPT_DATA_SERIES_ClearDataPoints

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesClear implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesClear started.\n"); int dsId = CreateTestDataSeries(); if (false == dataSeriesHasValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clear(IdToIdTable(dsId)); if (true == dataSeriesHasValues(dsId)) throw new OException("Data Series values were not cleared."); OConsole.oprint("ExampleDataSeriesClear finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return true if the specified data series has data points private boolean dataSeriesHasValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select distinct(1) from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); boolean hasValues = result.getNumRows() == 1; result.destroy(); return hasValues; } }

### `testGetDetails`

```java
public static com.olf.openjvs.Table testGetDetails(com.olf.openjvs.Table dsIdsOrNames) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `testSetDetails`

```java
public static int testSetDetails(com.olf.openjvs.Table dataSeriesDetails) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `saveAs`

```java
public static int saveAs(java.lang.String oldName, java.lang.String newName, java.lang.String newDescription) throws com.olf.openjvs.OException
```

Copy a Data Series. This method allows you to copy a simple Data Series to a new simple or snapshot Data Series. It allows you to copy a formula Data Series to a new formula Data Series containing the same formula variables. It allows you copy a formula Data Series to a snapshot Data Series that will contain only the details (none of the formula information). It allows you to copy a snapshot Data Series to another snapshot Data Series or to a simple Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Security Privilege 2002303 Modify Formula Data Series

**Parameters**
- oldName - Data Series name to be copied
- newName - Data Series name of new Data Series
- newDescription - description of new Data Series

**Returns:** Data Series Id

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesNameAs

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesSaveAs implements IScript { int firstDayOfNextMonth = getFirstDayOfNextMonth(); final int numHoursInDataSeries = 10; public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesSaveAs started.\n"); int dsId = CreateTestDataSeries("example simple ds"); DataSeries.saveAs(dsId, "example simple ds copy", "example description - ok to delete"); DataSeries.saveAs("example simple ds", "example simple ds saved as snapshot", "example description - ok to delete", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SNAPSHOT); OConsole.oprint("ExampleDataSeriesSaveAs finished.\n"); } // get first day of next month private int getFirstDayOfNextMonth() { int firstDay = -1; try { firstDay = OCalendar.getEOM(OCalendar.today()) + 1; } catch (OException e) { ; } return firstDay; } // Create a test data series private int CreateTestDataSeries(String dsName) throws OException { final int dsColRate = 4; int dataSeriesId = DataSeries.create(dsName, "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `saveAs`

```java
public static int saveAs(java.lang.String oldName, java.lang.String newName, java.lang.String newDescription, DATA_SERIES_TYPE_ENUM newDsType) throws com.olf.openjvs.OException
```

Copy a Data Series. This method allows you to copy a simple Data Series to a new simple or snapshot Data Series. It allows you to copy a formula Data Series to a new formula Data Series containing the same formula variables. It allows you copy a formula Data Series to a snapshot Data Series that will contain only the details (none of the formula information). It allows you to copy a snapshot Data Series to another snapshot Data Series or to a simple Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Security Privilege 2002303 Modify Formula Data Series

**Parameters**
- oldName - Data Series name to be copied
- newName - Data Series name of new Data Series
- newDescription - description of new Data Series
- newDsType - Data Series type of new Data Series

**Returns:** Data Series Id

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesNameAs

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesSaveAs implements IScript { int firstDayOfNextMonth = getFirstDayOfNextMonth(); final int numHoursInDataSeries = 10; public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesSaveAs started.\n"); int dsId = CreateTestDataSeries("example simple ds"); DataSeries.saveAs(dsId, "example simple ds copy", "example description - ok to delete"); DataSeries.saveAs("example simple ds", "example simple ds saved as snapshot", "example description - ok to delete", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SNAPSHOT); OConsole.oprint("ExampleDataSeriesSaveAs finished.\n"); } // get first day of next month private int getFirstDayOfNextMonth() { int firstDay = -1; try { firstDay = OCalendar.getEOM(OCalendar.today()) + 1; } catch (OException e) { ; } return firstDay; } // Create a test data series private int CreateTestDataSeries(String dsName) throws OException { final int dsColRate = 4; int dataSeriesId = DataSeries.create(dsName, "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `saveAs`

```java
public static int saveAs(int oldDsId, java.lang.String newName, java.lang.String newDescription) throws com.olf.openjvs.OException
```

Copy a Data Series. This method allows you to copy a simple Data Series to a new simple or snapshot Data Series. It allows you to copy a formula Data Series to a new formula Data Series containing the same formula variables. It allows you copy a formula Data Series to a snapshot Data Series that will contain only the details (none of the formula information). It allows you to copy a snapshot Data Series to another snapshot Data Series or to a simple Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Security Privilege 2002303 Modify Formula Data Series

**Parameters**
- oldDsId - Data Series id to be copied
- newName - Data Series name of new Data Series
- newDescription - description of new Data Series

**Returns:** Data Series Id

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesIdAs

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesSaveAs implements IScript { int firstDayOfNextMonth = getFirstDayOfNextMonth(); final int numHoursInDataSeries = 10; public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesSaveAs started.\n"); int dsId = CreateTestDataSeries("example simple ds"); DataSeries.saveAs(dsId, "example simple ds copy", "example description - ok to delete"); DataSeries.saveAs("example simple ds", "example simple ds saved as snapshot", "example description - ok to delete", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SNAPSHOT); OConsole.oprint("ExampleDataSeriesSaveAs finished.\n"); } // get first day of next month private int getFirstDayOfNextMonth() { int firstDay = -1; try { firstDay = OCalendar.getEOM(OCalendar.today()) + 1; } catch (OException e) { ; } return firstDay; } // Create a test data series private int CreateTestDataSeries(String dsName) throws OException { final int dsColRate = 4; int dataSeriesId = DataSeries.create(dsName, "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `saveAs`

```java
public static int saveAs(int oldDsId, java.lang.String newName, java.lang.String newDescription, DATA_SERIES_TYPE_ENUM newDsType) throws com.olf.openjvs.OException
```

Copy a Data Series. This method allows you to copy a simple Data Series to a new simple or snapshot Data Series. It allows you to copy a formula Data Series to a new formula Data Series containing the same formula variables. It allows you copy a formula Data Series to a snapshot Data Series that will contain only the details (none of the formula information). It allows you to copy a snapshot Data Series to another snapshot Data Series or to a simple Data Series. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Security Privilege 2002303 Modify Formula Data Series

**Parameters**
- oldDsId - Data Series id to be copied
- newName - Data Series name of new Data Series
- newDescription - description of new Data Series
- newDsType - Data Series type of new Data Series

**Returns:** Data Series Id

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesIdAs

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesSaveAs implements IScript { int firstDayOfNextMonth = getFirstDayOfNextMonth(); final int numHoursInDataSeries = 10; public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesSaveAs started.\n"); int dsId = CreateTestDataSeries("example simple ds"); DataSeries.saveAs(dsId, "example simple ds copy", "example description - ok to delete"); DataSeries.saveAs("example simple ds", "example simple ds saved as snapshot", "example description - ok to delete", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SNAPSHOT); OConsole.oprint("ExampleDataSeriesSaveAs finished.\n"); } // get first day of next month private int getFirstDayOfNextMonth() { int firstDay = -1; try { firstDay = OCalendar.getEOM(OCalendar.today()) + 1; } catch (OException e) { ; } return firstDay; } // Create a test data series private int CreateTestDataSeries(String dsName) throws OException { final int dsColRate = 4; int dataSeriesId = DataSeries.create(dsName, "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }

### `retrieveDSInfo`

```java
public static com.olf.openjvs.Table retrieveDSInfo() throws com.olf.openjvs.OException
```

Returns a table of Data Series Info Fields for all the Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_RetrieveDSInfoTable

### `retrieveDSInfo`

```java
public static com.olf.openjvs.Table retrieveDSInfo(int ds_header_id) throws com.olf.openjvs.OException
```

Returns a table of Data Series Info Fields for a specific Data Series MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- ds_header_id - The ID of a Data Series

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_RetrieveDSInfoTable

### `updateDSInfo`

```java
public static int updateDSInfo(int ds_header_id, com.olf.openjvs.Table ds_info_table) throws com.olf.openjvs.OException
```

Given a Data Series ID, updates its Info Fields MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Mgmnt Desktop

**Parameters**
- ds_header_id - The ID of a Data Series
- ds_info_table - A table of the Data Series Info Fields to set

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_UpdateDataSeriesInfoById

### `clearFromDateByName`

```java
public static int clearFromDateByName(java.lang.String name) throws com.olf.openjvs.OException
```

Clear all Data Series details for the Data Series specified. After clearing the details, the Data Series will be saved in the database and any dependent deals will be updated MINIMUM_SYSTEM_VERSION: V19 SECURITY: Needs 2002300 (Access Data Series) and 2002301 (Modify Data Series)

**Parameters**
- name - Data Series Name

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to clear the details.

**AvsFunction:** SCRIPT_DATA_SERIES_ClearFromDateByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateByName_1_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateByName started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValues = 0; if (0 == dataSeriesNumValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateByName(dsName); numValues = dataSeriesNumValues(dsId); if (numValues > 0) throw new OException("Data Series values were not cleared. " + numValues + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateByName finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }

### `clearFromDateByName`

```java
public static int clearFromDateByName(java.lang.String name, com.olf.openjvs.ODateTime start_date) throws com.olf.openjvs.OException
```

Clear all Data Series details for the Data Series specified starting with date specified. If no date specified, will delete all entries. After clearing the details, the Data Series will be saved in the database and any dependent deals will be updated MINIMUM_SYSTEM_VERSION: V19 SECURITY: Needs 2002300 (Access Data Series) and 2002301 (Modify Data Series)

**Parameters**
- name - Data Series Name
- start_date - Start Date and Time to clear values

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to clear the details.

**AvsFunction:** SCRIPT_DATA_SERIES_ClearFromDateByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateByName_2_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateByName started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValuesBefore = 0; int numValuesAfter = 0; int secondDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 2; ODateTime deleteStartDate = new ODateTime(secondDayOfNextMonth, 0); numValuesBefore = dataSeriesNumValues(dsId); if (0 == numValuesBefore) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateByName(dsName, deleteStartDate); numValuesAfter = dataSeriesNumValues(dsId); if (numValuesBefore == numValuesAfter) throw new OException("Data Series values were not cleared. " + numValuesAfter + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateByName finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 26; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }

### `clearFromDateById`

```java
public static int clearFromDateById(int ds_header_id) throws com.olf.openjvs.OException
```

Clear all Data Series details for the Data Series specified starting with date specified. If no date specified, will delete all entries. After clearing the details, the Data Series will be saved in the database and any dependent deals will be updated MINIMUM_SYSTEM_VERSION: V19 SECURITY: Needs 2002300 (Access Data Series) and 2002301 (Modify Data Series)

**Parameters**
- ds_header_id - Data Series Header Id

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to clear the details.

**AvsFunction:** SCRIPT_DATA_SERIES_ClearFromDateById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateById_1_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateById started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValues = 0; if (0 == dataSeriesNumValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateById(dsId); numValues = dataSeriesNumValues(dsId); if (numValues > 0) throw new OException("Data Series values were not cleared. " + numValues + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateById finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }

### `clearFromDateById`

```java
public static int clearFromDateById(int ds_header_id, com.olf.openjvs.ODateTime start_date) throws com.olf.openjvs.OException
```

Clear all Data Series details for the Data Series specified starting with date specified. If no date specified, will delete all entries. After clearing the details, the Data Series will be saved in the database and any dependent deals will be updated MINIMUM_SYSTEM_VERSION: V19 SECURITY: Needs 2002300 (Access Data Series) and 2002301 (Modify Data Series)

**Parameters**
- ds_header_id - Data Series Header Id
- start_date - Start Date and Time to clear values

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to clear the details.

**AvsFunction:** SCRIPT_DATA_SERIES_ClearFromDateById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateById_2_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateById started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValuesBefore = 0; int numValuesAfter = 0; int secondDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 2; ODateTime deleteStartDate = new ODateTime(secondDayOfNextMonth, 0); numValuesBefore = dataSeriesNumValues(dsId); if (0 == numValuesBefore) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateById(dsId, deleteStartDate); numValuesAfter = dataSeriesNumValues(dsId); if (numValuesBefore == numValuesAfter) throw new OException("Data Series values were not cleared. " + numValuesAfter + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateById finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 26; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }

### `save`

```java
public static int save(com.olf.openjvs.Table data_series) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `save`

```java
public static int save(com.olf.openjvs.Table data_series, java.lang.String time_zone) throws com.olf.openjvs.OException
```

Saves Data Series Data, from a table created by the retrieve function. Input table is in time_zone and are rates. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Management Desktop

**Parameters**
- data_series - Table containing Data Series data to update / add. Table is created by the retrieve function.
- time_zone - Name of the time zone the data is in.

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to save the Data Series.

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 3 parameters DataSeries.save(marchGMT); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `save`

```java
public static int save(com.olf.openjvs.Table data_series, java.lang.String time_zone, DS_DISPLAY_MODE_ENUM rateQuantityFlag) throws com.olf.openjvs.OException
```

Saves Data Series Data, from a table created by the retrieve function. Input table is in time_zone and are rates. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Management Desktop

**Parameters**
- data_series - Table containing Data Series data to update / add. Table is created by the retrieve function.
- time_zone - Name of the time zone the data is in.
- rateQuantityFlag - Determines whether the input data are rates or quantities.

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to save the Data Series.

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 2 parameters DataSeries.save(marchGMT, "GMT"); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `save`

```java
public static int save(com.olf.openjvs.Table data_series, java.lang.String time_zone, DS_DISPLAY_MODE_ENUM rateQuantityFlag, boolean clear) throws com.olf.openjvs.OException
```

Saves Data Series Data, from a table created by the retrieve function. Input table is in time_zone and are rates. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Management Desktop

**Parameters**
- data_series - Table containing Data Series data to update / add. Table is created by the retrieve function.
- time_zone - Name of the time zone the data is in.
- rateQuantityFlag - Determines whether the input data are rates or quantities.
- clear - If clear is true, existing data from first date/time of the data to the end of the data series will be deleted before loading in the new data.

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to save the Data Series.

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 1 parameter DataSeries.save(marchGMT, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `save`

```java
public static int save(com.olf.openjvs.Table data_series, java.lang.String time_zone, DS_DISPLAY_MODE_ENUM rateQuantityFlag, boolean clear, boolean skipPreProcess) throws com.olf.openjvs.OException
```

Saves Data Series Data, from a table created by the retrieve function. Input table is in time_zone and are rates. MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002301 Modify Data Series Management Desktop

**Parameters**
- data_series - Table containing Data Series data to update / add. Table is created by the retrieve function.
- time_zone - Name of the time zone the data is in.
- rateQuantityFlag - Determines whether the input data are rates or quantities.
- clear - If clear is true, existing data from first date/time of the data to the end of the data series will be deleted before loading in the new data.
- skipPreProcess - If skipPreProcess is true, the passed-in data series details table will be used to save data series changes in the save routine. Otherwise the table will be used for pre-process to generate another table that will be used for saving data series changes.

**Returns:** On success OLF_RETURN_SUCCEED, else < 0

**Throws**
- com.olf.openjvs.OException - OException when the system is unable to save the Data Series.

**AvsFunction:** SCRIPT_DATA_SERIES_SaveDataSeriesData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 3 parameters DataSeries.save(marchGMT); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }

### `getList`

```java
public static com.olf.openjvs.Table getList() throws com.olf.openjvs.OException
```

Returns a table of Data Series in the system that matches the input. Column names (in order) are ds_header_id, ds_name, ds_description, ds_gmt_start_time,ds_gmt_end_time, ds_header_version_num, user_id, ds_type_id, default_time_zone, default_uom, last_update, day_start_time. ds_type_id is the integer value of DATA_SERIES_TYPE_ENUM MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Returns:** On success a table. On failure a NULL

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesHeaders

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `getList`

```java
public static com.olf.openjvs.Table getList(boolean load_data_series_info) throws com.olf.openjvs.OException
```

Returns a table of Data Series in the system that matches the input. Column names (in order) are ds_header_id, ds_name, ds_description, ds_gmt_start_time,ds_gmt_end_time, ds_header_version_num, user_id, ds_type_id, default_time_zone, default_uom, last_update, day_start_time. ds_type_id is the integer value of DATA_SERIES_TYPE_ENUM MINIMUM_SYSTEM_VERSION: V23 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- load_data_series_info - whether or not data series info values need to be returned with data series

**Returns:** On success a table. On failure a NULL

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesHeaders

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table list = DataSeries.getList(false); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

### `getList`

```java
public static com.olf.openjvs.Table getList(boolean load_data_series_info, com.olf.openjvs.Table dsIdsOrNames) throws com.olf.openjvs.OException
```

Returns a table of Data Series in the system that matches the input. Column names (in order) are ds_header_id, ds_name, ds_description, ds_gmt_start_time,ds_gmt_end_time, ds_header_version_num, user_id, ds_type_id, default_time_zone, default_uom, last_update, day_start_time. ds_type_id is the integer value of DATA_SERIES_TYPE_ENUM MINIMUM_SYSTEM_VERSION: V23 SECURITY: Security Privilege 2002300 Access Data Series Mgmnt Desktop

**Parameters**
- load_data_series_info - whether or not data series info values need to be returned with data series
- dsIdsOrNames - input table wiith data series header ids or input table with data series names

**Returns:** On success a table. On failure a NULL

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** SCRIPT_DATA_SERIES_GetDataSeriesHeaders

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table t = Table.tableNew("ids"); t.addCol("ds_id", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, ID); Table list = DataSeries.getList(false, t); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a simple Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE.toInt()); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); // create a formula Data Series firstID = DataSeries.create(dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); checkNameandDescription(firstID, dsName, dsDescription, DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA.toInt()); // clean up - remove the Data Series we're just created t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); DataSeries.delete(t); int ds1 = DataSeries.create("example simple ds 1", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE, "EST", "MWH"); int ds2 = DataSeries.create("example simple ds 2", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE, "PST"); int ds3 = DataSeries.create("example simple ds 3", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SIMPLE); int ds4 = DataSeries.create("example formula ds 4", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA, "PST", "MWD"); int ds5 = DataSeries.create("example formula ds 5", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA, "EST"); int ds6 = DataSeries.create("example formula ds 6", "", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_FORMULA); Table vars = DataSeries.createFormulaVarsTables(); int ds7 = DataSeries.create("example formula ds 7", "", vars, "", "CST", "KWH"); int ds8 = DataSeries.create("example formula ds 8", "", vars, "", "BST"); int ds9 = DataSeries.create("example formula ds 9", "", vars, ""); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description, int type) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } if (type != list.getInt("ds_type_id", row)) { OConsole.oprint("Data Series Type is incorrect, is \"" + list.getInt("ds_type_id", row)+ "\" should be\"" + type +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\", description \"" + description +"\" and type " + type + " are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesCreateFormula implements IScript { static int firstDayOfNextMonth = -1, SECONDS_IN_HOUR = 3600; public void execute(IContainerContext context) throws OException { double ds1Vals[] = {1., 2., 3.}; double ds2Vals[] = {.4, .5, .6}; OConsole.oprint("ExampleDataSeriesCreateFormula started.\n"); firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int ds1Id = CreateThreeHourDataSeries("example simple ds 1", "ds1 - 3 hours", ds1Vals); int ds2Id = CreateThreeHourDataSeries("example simple ds 2", "ds2 - 3 hours", ds2Vals); Table vars = DataSeries.createFormulaVarsTables(); vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setInt(2, 1, ds1Id); vars.setString(1, 2, "DS2"); vars.setInt(2, 2, ds2Id); // create a formula data series that adds two data series - expect 1.4, 2.5, 3.6 int formulaId = DataSeries.create("example formula", "formula to add two data series", vars, "ds_output = DS1 + DS2;"); Table ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula"); ds.viewTable(); // update the formula by id - expect 5.0, 7.0, 9.0/ vars.setInt(2, 1, ds2Id); // col, row vars.setInt(2, 2, ds1Id); DataSeries.updateFormula(formulaId, vars, "ds_output = DS1 * 10.0 + DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by id"); ds.viewTable(); // update the formula by name - expect 2.5, 4.0, 5.0 vars = DataSeries.createFormulaVarsTables(0); // false is ds by name vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setString(2, 1, "example simple ds 1"); vars.setString(1, 2, "DS2"); vars.setString(2, 2, "example simple ds 2"); DataSeries.updateFormula("example formula", vars, "ds_output = DS1/DS2;"); ds = DataSeries.retrieve(IdToIdTable(formulaId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.setTableName("example formula updated by name"); ds.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormula finished.\n"); } // Create a 3 hour data series starting on first day of next month with the specified 3 values private int CreateThreeHourDataSeries(String name, String description, double[] vals) throws OException { int dsId = DataSeries.create(name, description); // this will initialize the columns Table ds = DataSeries.retrieve(IdToIdTable(dsId), DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, firstDayOfNextMonth, firstDayOfNextMonth); ds.clearRows(); ds.addNumRows(3); for (int row = 1; row <= 3; row++) { ODateTime dateTime = new ODateTime(firstDayOfNextMonth, 0); ds.setInt(1, row, firstDayOfNextMonth); dateTime.setTime((row-1)*SECONDS_IN_HOUR); ds.setDateTime(2, row, dateTime); dateTime.setTime(row*SECONDS_IN_HOUR); ds.setDateTime(3, row, dateTime); ds.setDouble(4, row, vals[row-1]); } DataSeries.save(ds); ds.destroy(); return dsId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesExportImport implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleExportImport started.\n"); String dsName1 = "Data Series example 1"; String dsName2 = "Data Series example 2"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName1, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName1, ""); DataSeries.create(dsName2, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "3/3/2020 07:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double if (row < 25) { marchGMT.setDouble(dsName1, row, row - 1.0); marchGMT.setDouble(dsName2, row, Util.DOUBLE_BLANK); } else { marchGMT.setDouble(dsName1, row, Util.DOUBLE_BLANK); marchGMT.setDouble(dsName2, row, row - 1.0); } } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); DataSeries.exportToFile("GMT Hourly Export.csv", dsNames); DataSeries.exportToFile("GMT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE); DataSeries.exportToFile("EPT 30 minute export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, "EPT"); DataSeries.exportToFile("GMT Hourly export of single day.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate, "GMT"); DataSeries.exportToFile("EPT Hourly export.csv", dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); DataSeries.delete(dsNames); DataSeries.importFromFile("EPT Hourly export.csv"); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("EPT - imported expect 5 1e-32 5 to 47"); marchEPT.viewTable(); DataSeries.delete(dsNames); Table results = Table.tableNew("results"); DataSeries.importFromFile("GMT Hourly export of single day.csv", results); marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - imported single day expect 0 to 23 then 24 1e-32 and 48 1e-32"); marchGMT.viewTable(); results.viewTable(); Boolean replace = true; DataSeries.importFromFile("EPT Hourly export.csv", results, replace); replace = false; DataSeries.importFromFile("EPT Hourly export.csv", results, replace); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleExportImport finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesRetrieveMappedDealsDeleteWithBlockingTable implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { String dsName1 = "Data Series 1"; String dsName2 = "Data Series 2"; String tranReference = "Data Series Example Tran"; Transaction tran1 = null; Transaction tran2 = null; Table tDataSeriesNames = Table.tableNew("data series names"); Table blocking = Table.tableNew("blocking"); OConsole.oprint("Data Series example stated.\n"); try { int dsID1 = DataSeries.create(dsName1, ""); int dsID2 = DataSeries.create(dsName2, ""); int firstDay = OCalendar.getEOM(OCalendar.today()) + 1; int lastDay = OCalendar.getSOM(firstDay); tran1 = CreatePowerDeal(tranReference, firstDay, lastDay); tran2 = CreatePowerDeal(tranReference, firstDay, lastDay); AddDataSeriesToDeal(tran1, "Scheduled", dsID1, 1.0); AddDataSeriesToDeal(tran2, "Scheduled", dsID1, 1.0); tran1.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran2.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tDataSeriesNames.addCol("name", COL_TYPE_ENUM.COL_STRING); tDataSeriesNames.addRowsWithValues("(" + dsName1 + "),(" + dsName2 +")"); Table mappedDeals = DataSeries.retrieveMappedDeals(tDataSeriesNames); mappedDeals.viewTable(); int numberMappedRows = mappedDeals.getNumRows(); if (numberMappedRows != 2) { OConsole.oprint("Mapped deals table has " + numberMappedRows + " it should have 2.\n"); } else { if (!mappedDeals.getString("ds_name", 1).equals(dsName1) || !mappedDeals.getString("ds_name", 2).equals(dsName1)) { OConsole.oprint("Mapped deals table has wrong Data Series.\n"); } else { OConsole.oprint("Mapped deals table is correct.\n"); try { DataSeries.delete(tDataSeriesNames, blocking); } catch (OException oe) { blocking.viewTable(); } if (blocking.getNumRows() == 0) { OConsole.oprint("Data Series deletion was not blocked by mapped deals, this is an error.\n"); } else { OConsole.oprint("Data Series deletion was blocked by mapped deals, this is the correct behavior.\n"); } } } } finally { if (tran1 != null) { tran1.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED); } if (tran2 != null) { tran2.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED); } DataSeries.delete(tDataSeriesNames); } OConsole.oprint("Data Series example completed.\n"); } private void AddDataSeriesToDeal(Transaction tran, String volumeType, int dsId, double multiplier) throws OException { try { tran.groupAdd(TRANF_GROUP.TRANF_GROUP_DATA_SERIES, side0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT); tran.setField(TRANF_FIELD.TRANF_DS_HEADER_ID, side0, "", dsId, 0); tran.setField(TRANF_FIELD.TRANF_DS_HEADER_VERSION_NUM, side0, "", 1, 0); tran.setField(TRANF_FIELD.TRANF_DS_MULTIPLIER, side0, "", Double.toString(multiplier), 0); tran.setField(TRANF_FIELD.TRANF_DS_VOLUME_TYPE, side0, "", volumeType, 0); OConsole.oprint("Data Series added to deal.\n"); } catch (Exception e) { OConsole.oprint("Error adding Data Series to deal: " + e.toString() + ".\n"); throw new OException(e.toString()); } } // create a power deal with the given dates private Transaction CreatePowerDeal(String reference, int startDate, int endDate) throws OException { Transaction tran = null; tran = new Transaction(INS_TYPE_ENUM.power_phys); tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); tran.setField(TRANF_FIELD.TRANF_START_DATE.toInt(), 0, "", OCalendar.formatJd(startDate)); tran.setField(TRANF_FIELD.TRANF_MAT_DATE.toInt(), 0, "", OCalendar.formatJd(endDate)); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT, 2)); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_EXTERNAL_BUNIT, 2)); // Column 2 is the BA/TR string whereas column 3 is the actual location name tran.setField(TRANF_FIELD.TRANF_POR_LOCATION, 0, "", GetFirstValueOfField(tran, TRANF_FIELD.TRANF_POR_LOCATION, 3)); tran.setField(TRANF_FIELD.TRANF_TIME_ZONE, 0, "", "GMT"); OConsole.oprint("Power Deal with reference \"" + reference + "\" created with date range " + OCalendar.formatJd(startDate) + " - " + OCalendar.formatJd(endDate) + "\n"); return tran; } // return the first value from the picklist for the specified field private String GetFirstValueOfField(Transaction tran, TRANF_FIELD field, int colnum) throws OException { Table validationList = tran.getValidationList(field); String firstValue = ""; try { if (validationList.getNumRows() <= 0) throw new OException("Error generating Tran Schedule data"); firstValue = validationList.getNumRows() > 0 ? validationList.getString(colnum, 1) : ""; } catch (OException oe) { throw oe; } finally { validationList.destroy(); } return firstValue; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); int endDate = startDate + 1; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("GMT - Initial expect 0 to 47"); marchGMT.viewTable(); // save data in GMT DataSeries.save(marchGMT); // retrieve data as 30 minute Quantities in EPT Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_30_MINUTE, startDate, endDate, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); marchQuantity.setTableTitle("EPT Quantity - Retrieved expect 2.5, 2.5 to 23.5, 23.5 then 10 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchQuantity.viewTable(); marchQuantity.setDouble(dsName, 1, 2.0); marchQuantity.setDouble(dsName, 2, 2.0); // save quantity data with first hour changed from 5, to 4 DataSeries.save(marchQuantity, "EPT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_QUANTITY); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate, "EPT"); marchEPT.setTableTitle("EPT - Retrieved expect 4, 6 to 47 then 5 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); for (int row = 1; row <= marchEPT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchEPT.setDouble(dsName, row, row - 1.0); } // save data in EPT DataSeries.save(marchEPT, "EPT"); // retrieve data in GMT marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchGMT.setTableTitle("GMT - Retrieved after EPT save expect 0 to 4 then 0 to 42"); marchGMT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExampleIsLicensed implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleIsLicensed started.\n"); try { DataSeries.isLicensed(); OConsole.oprint("DataSeries is licensed.\n"); } catch (OException oe) { OConsole.oprint("DataSeries is not licensed.\n"); OConsole.oprint(oe.getMessage()); OConsole.oprint("\n"); } OConsole.oprint("DataSeriesExampleIsLicensed is finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.DataSeries.*; public class ExampleDataSeriesCreateFormulaVarsTables implements IScript { public void execute(IContainerContext context) throws OException { int dsIdColIsInt = 0; OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables started.\n"); // By default, second column is an integer Data Series id column Table table = DataSeries.createFormulaVarsTables(); table.viewTable(); // Set flag to make second column a string Data Series name column table = DataSeries.createFormulaVarsTables(dsIdColIsInt); table.setTableTitle("vars with names"); table.viewTable(); OConsole.oprint("ExampleDataSeriesCreateFormulaVarsTables finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesRetrieveFormula implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesRetrieveFormula started.\n"); int ds1Id = DataSeries.create("example simple ds 1", ""); int ds2Id = DataSeries.create("example simple ds 2", ""); Table vars = DataSeries.createFormulaVarsTables(); vars.addNumRows(2); vars.setString(1, 1, "DS1"); // col, row vars.setInt(2, 1, ds1Id); vars.setString(1, 2, "DS2"); vars.setInt(2, 2, ds2Id); int formulaId = DataSeries.create("example formula", "formula to add two data series", vars, "ds_output = DS1 + DS2;"); Table formulaData = DataSeries.retrieveFormula(IdToIdTable(formulaId)); formulaData.setTableName("retrieved formula data"); formulaData.viewTable(); OConsole.oprint("ExampleDataSeriesRetrieveFormula finished.\n"); } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesClear implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesClear started.\n"); int dsId = CreateTestDataSeries(); if (false == dataSeriesHasValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clear(IdToIdTable(dsId)); if (true == dataSeriesHasValues(dsId)) throw new OException("Data Series values were not cleared."); OConsole.oprint("ExampleDataSeriesClear finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return true if the specified data series has data points private boolean dataSeriesHasValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select distinct(1) from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); boolean hasValues = result.getNumRows() == 1; result.destroy(); return hasValues; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDataSeriesSaveAs implements IScript { int firstDayOfNextMonth = getFirstDayOfNextMonth(); final int numHoursInDataSeries = 10; public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDataSeriesSaveAs started.\n"); int dsId = CreateTestDataSeries("example simple ds"); DataSeries.saveAs(dsId, "example simple ds copy", "example description - ok to delete"); DataSeries.saveAs("example simple ds", "example simple ds saved as snapshot", "example description - ok to delete", DATA_SERIES_TYPE_ENUM.DATA_SERIES_TYPE_SNAPSHOT); OConsole.oprint("ExampleDataSeriesSaveAs finished.\n"); } // get first day of next month private int getFirstDayOfNextMonth() { int firstDay = -1; try { firstDay = OCalendar.getEOM(OCalendar.today()) + 1; } catch (OException e) { ; } return firstDay; } // Create a test data series private int CreateTestDataSeries(String dsName) throws OException { final int dsColRate = 4; int dataSeriesId = DataSeries.create(dsName, "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateByName_1_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateByName started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValues = 0; if (0 == dataSeriesNumValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateByName(dsName); numValues = dataSeriesNumValues(dsId); if (numValues > 0) throw new OException("Data Series values were not cleared. " + numValues + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateByName finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateByName_2_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateByName started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValuesBefore = 0; int numValuesAfter = 0; int secondDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 2; ODateTime deleteStartDate = new ODateTime(secondDayOfNextMonth, 0); numValuesBefore = dataSeriesNumValues(dsId); if (0 == numValuesBefore) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateByName(dsName, deleteStartDate); numValuesAfter = dataSeriesNumValues(dsId); if (numValuesBefore == numValuesAfter) throw new OException("Data Series values were not cleared. " + numValuesAfter + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateByName finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 26; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateById_1_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateById started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValues = 0; if (0 == dataSeriesNumValues(dsId)) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateById(dsId); numValues = dataSeriesNumValues(dsId); if (numValues > 0) throw new OException("Data Series values were not cleared. " + numValues + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateById finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 4; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class ExampleDSClearFromDateById_2_parameter implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleDSClearFromDateById started.\n"); String dsName = "example simple ds"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } int dsId = CreateTestDataSeries(); int numValuesBefore = 0; int numValuesAfter = 0; int secondDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 2; ODateTime deleteStartDate = new ODateTime(secondDayOfNextMonth, 0); numValuesBefore = dataSeriesNumValues(dsId); if (0 == numValuesBefore) throw new OException("Data Series does not have any values."); DataSeries.clearFromDateById(dsId, deleteStartDate); numValuesAfter = dataSeriesNumValues(dsId); if (numValuesBefore == numValuesAfter) throw new OException("Data Series values were not cleared. " + numValuesAfter + " entries remaining"); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); OConsole.oprint("ExampleDSClearFromDateById finished.\n"); } // Create a test data series private int CreateTestDataSeries() throws OException { final int numHoursInDataSeries = 26; final int dsColRate = 4; int firstDayOfNextMonth = OCalendar.getEOM(OCalendar.today()) + 1; int dataSeriesId = DataSeries.create("example simple ds", "jvs example - ok to delete"); Table ds = null; ODateTime startDateTime = new ODateTime(firstDayOfNextMonth, 0); ODateTime endDateTime = ODateTime.dtNew(); startDateTime.addHoursToDateTime(endDateTime, numHoursInDataSeries); Table dsIds = IdToIdTable(dataSeriesId); ds = DataSeries.retrieve(dsIds, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDateTime.getDate(), endDateTime.getDate()); dsIds.destroy(); for (int row = 1; row <= numHoursInDataSeries; row++) { ds.setDouble(dsColRate, row, 1.0 * row); } DataSeries.save(ds); ds.destroy(); return dataSeriesId; } // Return an id table containing the specified id private Table IdToIdTable(int dsId) throws OException { Table dsIds = Table.tableNew("ids"); dsIds.addCol("ds_id", COL_TYPE_ENUM.COL_INT); dsIds.addRow(); dsIds.setInt(1, 1, dsId); // col, row return dsIds; } // return number of data points for the specified data series has private int dataSeriesNumValues(int dsId) throws OException { Table result = Table.tableNew(); Transaction tran = null; String sqlString = "select count(*)from data_series_detail where ds_header_id = " + dsId; DBaseTable.execISql(result, sqlString); int numValues = result.getNumRows(); result.destroy(); return numValues; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 3 parameters DataSeries.save(marchGMT); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 2 parameters DataSeries.save(marchGMT, "GMT"); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; import com.olf.openjvs.DataSeries.enums.*; public class DataSeriesExampleRetrieveSave implements IScript { static int firstDayOfNextMonth = -1; static int side0 = 0; public void execute(IContainerContext context) throws OException { OConsole.oprint("DataSeriesExampleRetrieveSave started.\n"); String dsName = "Data Series example"; Table dsNames = Table.tableNew("data series names"); boolean clear = true; dsNames.addCol("ids", COL_TYPE_ENUM.COL_STRING); dsNames.addRowsWithValues("(" + dsName + ")"); Table list = DataSeries.getList(); list.sortCol("ds_name"); int rowFound = list.findString("ds_name", dsName, SEARCH_ENUM.FIRST_IN_GROUP); if (rowFound > 0) { // need to delete the data series we want to use DataSeries.delete(dsNames); } DataSeries.create(dsName, ""); // to save new or updated data series, first retrieve for the dates and time zones desired // in the DB I'm using for testing, EPT is defined with a transition at March 3, 2020 at 7 AM GMT String eptTransition = "March 3, 2020 7:00 AM"; int startDate = ODateTime.strDateTimeToDate(eptTransition); ODateTime OdStartDate = new ODateTime(startDate); OConsole.print("Start Date " + OdStartDate.toString() + " \n"); int startDate2 = startDate + 1; int endDate = startDate + 2; // retrieve data in GMT. Table format is "Date" (int), "Start Time" (ODateTime), "End Time" (ODateTime), "Data Series example" (double) // the fourth column has the name of the data series as its title. If more than one Data Series is requested then the fourth column // through the last are named for the Data Series they contain Table marchGMT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); for (int row = 1; row <= marchGMT.getNumRows(); row++) { // set values. format of returned table is date, start date time, end date time, double marchGMT.setDouble(dsName, row, row - 1.0); } marchGMT.setTableTitle("Initial 3 days starting " + OdStartDate.toString() + " expect 0 to 71"); marchGMT.viewTable(); // save data in GMT, quantity mode, clear = false - defaulting 1 parameter DataSeries.save(marchGMT, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE); // retrieve data Table marchQuantity = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, startDate2); marchQuantity.setTableTitle("Retrieved two days - expect 0 to 47"); marchQuantity.viewTable(); // save 2 day with clear set, the third day should be set to double_blank DataSeries.save(marchQuantity, "GMT", DS_DISPLAY_MODE_ENUM.DS_DISPLAY_MODE_RATE, clear); Table marchEPT = DataSeries.retrieve(dsNames, DS_GRANULARITY_ENUM.GRANULARITY_60_MINUTE, startDate, endDate); marchEPT.setTableTitle("Retrieved 3 days, after save of two days with clear, expect 0-47 then the rest 1e-32 (Util.DOUBLE_BLANK) which designates an empty (blank) cell"); marchEPT.viewTable(); DataSeries.delete(dsNames); OConsole.oprint("DataSeriesExampleRetrieveSave finished.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table list = DataSeries.getList(); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table list = DataSeries.getList(false); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DataSeries.*; public class DataSeriesExamplesCreateDeleteUpdateNameUpdateDescriptionList implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Start Data Series Example.\n"); String dsName = "Data Series 1"; String dsDescription = "First Data Series"; String updated = "_updated"; // clean up - remove the Data Series we're going to use, if it exists Table t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, dsName); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.setString(1, 1, dsName + updated); try { DataSeries.delete(t); } catch (OException oe) { // the only reason for this to have failed is that the name doesn't exist, this is what we want } t.destroy(); // create a Data Series int firstID = DataSeries.create(dsName, dsDescription); // check that it was created correctly checkNameandDescription(firstID, dsName, dsDescription); // change the name and description by ID DataSeries.updateName(firstID, dsName + updated); DataSeries.updateDescription(firstID, dsDescription + updated); checkNameandDescription(firstID, dsName + updated, dsDescription + updated); // change name and description by name, note when the description is changed the name is back to the original DataSeries.updateName(dsName + updated, dsName); DataSeries.updateDescription(dsName, dsDescription); checkNameandDescription(firstID, dsName, dsDescription); // lets clean up - we'll delete the data series that was created by its ID t = Table.tableNew("names"); t.addCol("ds_name", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, firstID); DataSeries.delete(t); t.destroy(); OConsole.oprint("Data Series Example finished successfully.\n"); } private int checkNameandDescription(int ID, String name, String description) throws OException { Table t = Table.tableNew("ids"); t.addCol("ds_id", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, ID); Table list = DataSeries.getList(false, t); list.sortCol("ds_header_id"); int row = list.findInt("ds_header_id", ID, SEARCH_ENUM.FIRST_IN_GROUP); if (row < 0) { OConsole.oprint("Data Series \"" + name + "\" was not found.\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! name.equals(list.getString("ds_name", row))) { OConsole.oprint("Data Series name is incorrect, is \"" + list.getString("ds_name", row)+ "\" should be\"" + name +"\"\n"); return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); } if (! description.equals(list.getString("ds_description", row))) { OConsole.oprint("Data Series description is incorrect, is \"" + list.getString("ds_description", row)+ "\" should be\"" + description +"\"\n"); } OConsole.oprint("Data Series name \"" + name +"\" and description \"" + description +"\" are correct.\n"); return OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); } }
```

## Provenance

Embedded pages: `DataSeries.html`, `DataSeries_1.html`
