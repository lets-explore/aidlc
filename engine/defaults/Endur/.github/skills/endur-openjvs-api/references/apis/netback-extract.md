# NetbackExtract

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class NetbackExtract extends java.lang.Object`

This class contains methods to perform NetBack processing,

## Constructors

### `NetbackExtract`

```java
public NetbackExtract()
```

No description documented.

## Methods

### `queryCreate`

```java
public static Table queryCreate(int query_id) throws OException
```

This function creates a Netback Extract query structure for use with create (). It must be called before create () and before any other NETBACK_ExtractQuery function. When finished, free the allocated resources with a call to queryDestroy ().

**Parameters**
- query_id - A query id created by one of OpenJVS's QUERY_ functions.

**Returns:** Returns a valid Table on success containing query information (or NULL on failure). The caller does not access the contents of this table.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractQueryCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `queryDestroy`

```java
public static int queryDestroy( Table nbq) throws OException
```

This function reclaims the resources allocated by the queryCreate () call.

**Parameters**
- nbq - The table pointer originally returned by queryCreate ().

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED always.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractQueryDestroy

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `queryAddInfoField`

```java
public static int queryAddInfoField( Table nbq, java.lang.String info_field_type, java.lang.String info_field_name) throws OException
```

For the next call to create (), extract info table data for the given table and field. Prerequisites: queryCreate () indicates the info field to be extracted. Info fields are defined per installation. indicates the info table to be used. Valid values are 'Param', 'Party', and 'Tran'.

**Parameters**
- nbq - The table pointer originally returned by queryCreate ().
- info_field_type -
- info_field_name -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED = success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE = failure.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractQueryAddInfoField

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `queryAddProdMonth`

```java
public static int queryAddProdMonth( Table nbq, int prod_month) throws OException
```

create (), extract data that has prod_month as the production month and year. To generate extracts for multiple months, call this api multiple times before calling create (). Prerequisites: queryCreate ().

**Parameters**
- nbq - The table pointer originally returned by queryCreate (). prod_month - the production month (with format YYYYMM).
- prod_month -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED = success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE = failure.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractQueryAddProdMonth

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq) throws OException
```

No description documented.

**Parameters**
- nbq -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -
- deal_charges_table_name -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -
- deal_charges_table_name -
- nom_charges_table_name -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name, java.lang.String info_fields_table_name) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -
- deal_charges_table_name -
- nom_charges_table_name -
- info_fields_table_name -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name, java.lang.String info_fields_table_name, int group_charges) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -
- deal_charges_table_name -
- nom_charges_table_name -
- info_fields_table_name -
- group_charges -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name, java.lang.String info_fields_table_name, int group_charges, java.lang.String grid_service_name) throws OException
```

No description documented.

**Parameters**
- nbq -
- main_table_name -
- deal_charges_table_name -
- nom_charges_table_name -
- info_fields_table_name -
- group_charges -
- grid_service_name -

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `create`

```java
public static Table create( Table nbq, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name, java.lang.String info_fields_table_name, int group_charges, java.lang.String grid_service_name, java.lang.String grid_service_method_name) throws OException
```

This function generates a Netback Extract based on the information in the supplied query table, nbq. The Extract data is returned to the user and placed in the named USER database tables. API NETBACK_ExtractTablesCreate() is used to create a set of empty Netback Extract USER tables. API purge () is used to control the number of extracts contained in the USER tables. In V81R2 and above, this function has been grid-enabled. Prerequisites: queryCreate (). The version number for an extract is derived by incrementing the version number of the most recent extract for the given prod_month found in table 'main_table_name'. If no extract is found, the version will start at 1. To be consistent with other Endur counters, the version number for a given prod_month will reset to 1 after reaching 10 million. Extracts are identified by prod_month and version_num. return table - netback_extract_status COL_TYPE_ENUM.COL_TABLE netback_extract_main COL_TYPE_ENUM.COL_TABLE netback_extract_deal_charges COL_TYPE_ENUM.COL_TABLE netback_extract_info_fields COL_TYPE_ENUM.COL_TABLE netback_extract_status table - prod_month COL_TYPE_ENUM.COL_INT version_num COL_TYPE_ENUM.COL_INT return_code COL_TYPE_ENUM.COL_INT return_desc COL_TYPE_ENUM.COL_STRING netback_extract_main table - return_code COL_TYPE_ENUM.COL_INT prod_month COL_TYPE_ENUM.COL_INT version_num COL_TYPE_ENUM.COL_INT deal_tracking_num COL_TYPE_ENUM.COL_INT param_seq_num COL_TYPE_ENUM.COL_INT nom_tran_type_id COL_TYPE_ENUM.COL_INT nom_tran_type_name COL_TYPE_ENUM.COL_STRING pay_rec_id COL_TYPE_ENUM.COL_INT pay_rec_name COL_TYPE_ENUM.COL_STRING receipt_location_id COL_TYPE_ENUM.COL_INT receipt_location_name COL_TYPE_ENUM.COL_STRING receipt_ic_loc_id COL_TYPE_ENUM.COL_INT receipt_ic_loc_name COL_TYPE_ENUM.COL_STRING delivery_location_id COL_TYPE_ENUM.COL_INT delivery_location_name COL_TYPE_ENUM.COL_STRING delivery_ic_loc_id COL_TYPE_ENUM.COL_INT delivery_ic_loc_name COL_TYPE_ENUM.COL_STRING price_type COL_TYPE_ENUM.COL_STRING ins_type_id COL_TYPE_ENUM.COL_INT ins_type_name COL_TYPE_ENUM.COL_STRING int_lentity_id COL_TYPE_ENUM.COL_INT int_lentity_name COL_TYPE_ENUM.COL_STRING ext_lentity_id COL_TYPE_ENUM.COL_INT ext_lentity_name COL_TYPE_ENUM.COL_STRING shipper_id COL_TYPE_ENUM.COL_INT shipper_name COL_TYPE_ENUM.COL_STRING pipeline_id COL_TYPE_ENUM.COL_INT pipeline_name COL_TYPE_ENUM.COL_STRING ext_ref COL_TYPE_ENUM.COL_STRING service_type_id COL_TYPE_ENUM.COL_INT service_type_name COL_TYPE_ENUM.COL_STRING region_id COL_TYPE_ENUM.COL_INT region_name COL_TYPE_ENUM.COL_STRING currency_id COL_TYPE_ENUM.COL_INT currency_name COL_TYPE_ENUM.COL_STRING idx_unit_id COL_TYPE_ENUM.COL_INT idx_unit_name COL_TYPE_ENUM.COL_STRING receipt_vol COL_TYPE_ENUM.COL_DOUBLE delivery_vol COL_TYPE_ENUM.COL_DOUBLE fuel_drop COL_TYPE_ENUM.COL_DOUBLE resolved_price COL_TYPE_ENUM.COL_DOUBLE market_price COL_TYPE_ENUM.COL_DOUBLE transport_type_id COL_TYPE_ENUM.COL_INT transport_type_name COL_TYPE_ENUM.COL_STRING intercompany_flag COL_TYPE_ENUM.COL_STRING trade_date COL_TYPE_ENUM.COL_DATE_TIME personnel_id COL_TYPE_ENUM.COL_INT personnel_name COL_TYPE_ENUM.COL_STRING last_update COL_TYPE_ENUM.COL_DATE_TIME netback_extract_deal_charges table - prod_month COL_TYPE_ENUM.COL_INT version_num COL_TYPE_ENUM.COL_INT deal_tracking_num COL_TYPE_ENUM.COL_INT param_seq_num COL_TYPE_ENUM.COL_INT counterparty_id COL_TYPE_ENUM.COL_INT counterparty_name COL_TYPE_ENUM.COL_STRING pay_rec_id COL_TYPE_ENUM.COL_INT pay_rec_name COL_TYPE_ENUM.COL_STRING location_id COL_TYPE_ENUM.COL_INT location_name COL_TYPE_ENUM.COL_STRING ic_loc_id COL_TYPE_ENUM.COL_INT ic_loc_name COL_TYPE_ENUM.COL_STRING cflow_type_id COL_TYPE_ENUM.COL_INT cflow_type_name COL_TYPE_ENUM.COL_STRING fee_vol_calc_type_id COL_TYPE_ENUM.COL_INT fee_vol_calc_type_name COL_TYPE_ENUM.COL_STRING fee_rate COL_TYPE_ENUM.COL_DOUBLE fee_volume COL_TYPE_ENUM.COL_DOUBLE fee_value COL_TYPE_ENUM.COL_DOUBLE netback_extract_nom_charges table - prod_month COL_TYPE_ENUM.COL_INT version_num COL_TYPE_ENUM.COL_INT deal_tracking_num COL_TYPE_ENUM.COL_INT nom_tran_type_id COL_TYPE_ENUM.COL_INT nom_tran_type_name COL_TYPE_ENUM.COL_STRING receipt_location_id COL_TYPE_ENUM.COL_INT receipt_location_name COL_TYPE_ENUM.COL_STRING receipt_ic_loc_id COL_TYPE_ENUM.COL_INT receipt_ic_loc_name COL_TYPE_ENUM.COL_STRING delivery_location_id COL_TYPE_ENUM.COL_INT delivery_location_name COL_TYPE_ENUM.COL_STRING delivery_ic_loc_id COL_TYPE_ENUM.COL_INT delivery_ic_loc_name COL_TYPE_ENUM.COL_STRING transport_type_id COL_TYPE_ENUM.COL_INT transport_type_name COL_TYPE_ENUM.COL_STRING std_charge_type_id COL_TYPE_ENUM.COL_INT std_charge_type_name COL_TYPE_ENUM.COL_STRING charge_rate COL_TYPE_ENUM.COL_DOUBLE charge_volume COL_TYPE_ENUM.COL_DOUBLE charge_value COL_TYPE_ENUM.COL_DOUBLE netback_extract_info_fields table - prod_month COL_TYPE_ENUM.COL_INT version_num COL_TYPE_ENUM.COL_INT deal_tracking_num COL_TYPE_ENUM.COL_INT param_seq_num COL_TYPE_ENUM.COL_INT info_field_type COL_TYPE_ENUM.COL_STRING info_field_name COL_TYPE_ENUM.COL_STRING info_field_value COL_TYPE_ENUM.COL_STRING See NETBACK_ExtractTablesCreate() for a description of each of the remaining netback_extract tables.

**Parameters**
- nbq - The table pointer originally returned by queryCreate ().
- main_table_name - optional - The name of the USER table to recieve the netback_extract_main table data. If not specified, this data will not be saved to the database.
- deal_charges_table_name - optional - The name of the USER table to recieve the netback_extract_deal_charges table data. If not specified, this data will not be saved to the database.
- nom_charges_table_name - optional - The name of the USER table to recieve the netback_extract_nom_charges table data. If not specified, this data will not be saved to the database.
- info_fields_table_name - optional - The name of the USER table to recieve the netback_extract_info_fields table data. If not specified, this data will not be saved to the database.
- group_charges - optional - True or False. Group netback_extract_main data by prod_month, version_num, deal_tracking_num, param_seq_num, nom_tran_type_id, pay_rec_id, receipt_location_id, delivery_location_id, and price_type. If not specified, grouping will not be done.
- grid_service_name - to run on the grid, specify the service name. default = "Custom". (80R2 and up)
- grid_service_method_name - to run on the grid, specify the method name. default = "SplitProcess" (80R2 and up)

**Returns:** Returns a table of tables containing one row with the following table columns - col 1 - extract status for each prod_month requested. See Comments below for the structure of this table. col 2 - netback_extract_main data. See Comments below for the structure of this table. col 3 - netback_extract_deal_charges data. See Comments below for the structure of this table. col 4 - netback_extract_nom_charges data. See Comments below for the structure of this table. col 5 - netback_extract_info_fields data. See Comments below for the structure of this table.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractCreate

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

### `purge`

```java
public static int purge(int prod_month, int version_num, java.lang.String main_table_name, java.lang.String deal_charges_table_name, java.lang.String nom_charges_table_name, java.lang.String info_fields_table_name) throws OException
```

This function deletes Netback Extracts from the extract tables when they are no longer needed. Eliminating uneeded extracts will available space in the database and improve extract creation and query performance.

**Parameters**
- prod_month - the production month (with format YYYYMM). If prod_month is given as -1, then all prod_month's will be eligible for deleting based on the version_num supplied below.
- version_num - the specific version number of an extract to be deleted. The version number was returned to the caller when create () was run. It can also be found in table 'main_table_name'. If version_num is given as -1, then only the lastest version will be kept for the given prod_month. main_table_name - The name of the USER table to recieve the netback_extract_main table data. deal_charges_table_name - The name of the USER table to recieve the netback_extract_deal_charges table data.
- main_table_name -
- deal_charges_table_name -
- nom_charges_table_name - The name of the USER table to recieve the netback_extract_nom_charges table data. info_fields_table_name - The name of the USER table to recieve the netback_extract_info_fields table data.
- info_fields_table_name -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED for success. Otherwise an OLF error code.

**Throws**
- OException

**AvsFunction:** NETBACK_ExtractPurge

**Example:** int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );

## Source examples

```java
int query_id = Query.run( "jp my netback query" ); // Customize with your saved query id, int test_prod_month_1 = 200504; // prod_months, int test_prod_month_2 = 200505; String info_type_1 = "Party"; // and info fields. String info_name_1 = "Netback Test"; String info_type_2 = "Tran"; String info_name_2 = "External ID Number"; String main_table_nm = "USER_nb_extract_main"; String deal_table_nm = "USER_nb_extract_deal_charges"; String nom_table_nm = "USER_nb_extract_nom_charges"; String info_table_nm = "USER_nb_extract_info_fields"; Table netback_query_descriptor = Util.NULL_TABLE; Table extract_return_table = Util.NULL_TABLE; NetbackExtract.purge( -1, -1, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); // Housekeeping for test runs. netback_query_descriptor = NetbackExtract.queryCreate( query_id ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_1 ); NetbackExtract.queryAddProdMonth( netback_query_descriptor, test_prod_month_2 ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Party", "Netback Test" ); NetbackExtract.queryAddInfoField( netback_query_descriptor, "Tran", "External ID Number" ); extract_return_table = NetbackExtract.create( netback_query_descriptor, main_table_nm, deal_table_nm, nom_table_nm, info_table_nm ); extract_return_table.viewTable(); // or whatever processing you'd like to do. NetbackExtract.queryDestroy( netback_query_descriptor ); extract_return_table.viewTable(); // or whatever processing you'd like to do. // extract_return_table.destroy(); // If you're not calling TABLE_ViewTable(), remember to destroy the result table when you're done with it. Query.clear( query_id );
```

## Provenance

Embedded pages: `NetbackExtract.html`, `NetbackExtract_1.html`
