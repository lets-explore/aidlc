# ETag

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ETag extends OIntPtr`

This class contains methods related to Etagging.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ETag wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `setField`

```java
public int setField(int field, int mseg, java.lang.String name, java.lang.String edit_string) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- edit_string -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); } }

### `setField`

```java
public int setField(int field, int mseg, java.lang.String name, java.lang.String edit_string, int pseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- edit_string -
- pseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1); } }

### `setField`

```java
public int setField(int field, int mseg, java.lang.String name, java.lang.String edit_string, int pseg, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- edit_string -
- pseg -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1); } }

### `setField`

```java
public int setField(int field, int mseg, java.lang.String name, java.lang.String edit_string, int pseg, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- edit_string -
- pseg -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1, -1); } }

### `setField`

```java
public int setField(int field, int mseg, java.lang.String name, java.lang.String edit_string, int pseg, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given ETag and for the indicated qualifiers, this function sets the value of the specified etagf field. Not all qualifiers are applicable to all etagf fields. @param etag :: The ETag for which an ETagf field value is to be set. field :: The enumeration for the trand field to be set. mseg :: The first qualifier, often the market segment sequence number. name :: Ignored, not supported edit_string :: The character string with which to set the value of the ETagf field. pseg :: The second qualifier, often the physical segment sequence number, optional, default is -1. seq_num_3 :: The third qualifier, optional, default is -1. seq_num_4 :: The fourth qualifier, optional, default is -1. seq_num_5 :: The fifth qualifier, optional, default is -1.

**Parameters**
- field -
- mseg -
- name -
- edit_string -
- pseg -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1, -1, -1); } }

### `groupAdd`

```java
public int groupAdd(int group, int mseg, int action) throws OException
```

No description documented.

**Parameters**
- group -
- mseg -
- action -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } }

### `groupAdd`

```java
public int groupAdd(int group, int mseg, int action, int pseg) throws OException
```

No description documented.

**Parameters**
- group -
- mseg -
- action -
- pseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1); } }

### `groupAdd`

```java
public int groupAdd(int group, int mseg, int action, int pseg, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- group -
- mseg -
- action -
- pseg -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1); } }

### `groupAdd`

```java
public int groupAdd(int group, int mseg, int action, int pseg, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- group -
- mseg -
- action -
- pseg -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1, -1); } }

### `groupAdd`

```java
public int groupAdd(int group, int mseg, int action, int pseg, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This function provides a consistent means for adding and deleting rows to tables Works like groupAdd

**Parameters**
- group - The enumeration for the ETagf group to be added to or deleted from. See etagf_group enumerations for valid choices
- mseg - The first qualifier, often the market segment sequence number.
- action - The enumeration for action. Valid choices are TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_DELETE_EXACT
- pseg - The second qualifier, often the physical segment sequence number, optional, default is -1.
- seq_num_3 - The third qualifier, optional, default is -1.
- seq_num_4 - The fourth qualifier, optional, default is -1.
- seq_num_5 - The fifth qualifier, optional, default is -1.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED = 1 OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE = -12, OLF_RETURN_CODE.OLF_RETURN_APP_UNSUPPORTED= -15

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1, -1, -1); } }

### `getField`

```java
public java.lang.String getField(int field, int mseg, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }

### `getField`

```java
public java.lang.String getField(int field, int mseg, java.lang.String name, int pseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }

### `getField`

```java
public java.lang.String getField(int field, int mseg, java.lang.String name, int pseg, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }

### `getField`

```java
public java.lang.String getField(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }

### `getField`

```java
public java.lang.String getField(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given ETag and for the indicated qualifiers, this function gets the value of the specified ETagf field. Not all qualifiers are applicable to all ETagf fields. @param etag :: The ETag for which an ETagf field value is to be set. field :: The enumeration for the trand field to be set. mseg :: The first qualifier, often the market segment sequence number. name :: Ignored, not supported edit_string :: The character string with which to set the value of the ETagf field. pseg :: The second qualifier, often the physical segment sequence number, optional, default is -1. seq_num_3 :: The third qualifier, optional, default is -1. seq_num_4 :: The fourth qualifier, optional, default is -1. seq_num_5 :: The fifth qualifier, optional, default is -1.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }

### `getFieldInt`

```java
public int getFieldInt(int field) throws OException
```

No description documented.

**Parameters**
- field -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt()); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg, java.lang.String name, int pseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg, java.lang.String name, int pseg, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given ETag and for the indicated qualifiers, this function gets the value of the specified tranf field and converts the string to an integer value. Not all qualifiers are applicable to all ETagf fields.

**Parameters**
- field - The enumeration for the trand field to be set.
- mseg - The first qualifier, often the market segment sequence number.
- name - Ignored, not supported
- pseg - The second qualifier, often the physical segment sequence number, optional, default is -1.
- seq_num_3 - The third qualifier, optional, default is -1.
- seq_num_4 - The fourth qualifier, optional, default is -1.
- seq_num_5 - The fifth qualifier, optional, default is -1.

**Returns:** The value of the indicated ETagf field converted to an integer value, or 0 (zero) on error

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field) throws OException
```

No description documented.

**Parameters**
- field -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt()); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg, java.lang.String name, int pseg) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg, java.lang.String name, int pseg, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- mseg -
- name -
- pseg -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int mseg, java.lang.String name, int pseg, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given ETag and for the indicated qualifiers, this function gets the value of the specified tranf field and converts the string to a double value. Not all qualifiers are applicable to all ETagf fields.

**Parameters**
- field - The enumeration for the trand field to be set.
- mseg - The first qualifier, often the market segment sequence number.
- name - Ignored, not supported
- pseg - The second qualifier, often the physical segment sequence number, optional, default is -1.
- seq_num_3 - The third qualifier, optional, default is -1.
- seq_num_4 - The fourth qualifier, optional, default is -1.
- seq_num_5 - The fifth qualifier, optional, default is -1.

**Returns:** The value of the indicated ETagf field converted to a double value, or ??? on error.

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }

### `getTotalNumMarketSegments`

```java
public int getTotalNumMarketSegments() throws OException
```

Returns the total number of market segments in an ETag. A valid ETag will always have at least 2 Market Segments. ETAGF sequence numbers for market segments are generally 0 based (from 0 up to this return). ETag functions taking N are generally 1 based (1 up to an includeing this return).

**Returns:** The number of Market Segments

**Throws**
- OException

**AvsFunction:** ETAG_GetTotalNumMarketSegments

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getTotalNumPhysicalSegments`

```java
public int getTotalNumPhysicalSegments() throws OException
```

Returns the total number of physical segments in an ETag. A valid ETag will always have at least 2 Physical Segments

**Returns:** The number of Physical Segments

**Throws**
- OException

**AvsFunction:** ETAG_GetTotalNumPhysicalSegments

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNthPhysicalSegmentMarketSN`

```java
public int getNthPhysicalSegmentMarketSN(int n) throws OException
```

Returns the first sequence number for ETAGF calls for the N (1 based) physical segment. This should be called to convert from NERC (XML) numbering of physical segement to internal endur ETAGF sequence numbers

**Parameters**
- n - the physical segment index (1 based)

**Returns:** The sequence number or -1 on an invalid etag or index

**Throws**
- OException

**AvsFunction:** ETAG_GetNthPhysicalSegmentMarketSN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNthPhysicalSegmentPhysicalSN`

```java
public int getNthPhysicalSegmentPhysicalSN(int n) throws OException
```

Returns the second sequence number for ETAGF calls for the N (1 based) physical segment. This should be called to convert from NERC (XML) numbering of physical segement to internal endur ETAGF sequence numbers

**Parameters**
- n - the physical segment index (1 based)

**Returns:** The sequence number or -1 on an invalid etag or index

**Throws**
- OException

**AvsFunction:** ETAG_GetNthPhysicalSegmentPhysicalSN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `isMarketSegmentGenOrLoad`

```java
public int isMarketSegmentGenOrLoad(int sn1) throws OException
```

Determines if a market segment is either Generation or Load

**Parameters**
- sn1 - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )

**Returns:** Returns FALSE on error

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_IsMarketSegmentGenOrLoad

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `isPhysicalSegmentGenOrLoad`

```java
public int isPhysicalSegmentGenOrLoad(int sn1, int sn2) throws OException
```

Determines if a physical segment is either Generation or Load

**Parameters**
- sn1 - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- sn2 - the second (physical) sequence number (generally from getNthPhysicalSegmentPhysicalSN )

**Returns:** FALSE on error

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_IsPhysicalSegmentGenOrLoad

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumPhysicalSegments`

```java
public int getNumPhysicalSegments(int mseg) throws OException
```

Returns the number of physical segments on a market segment None

**Parameters**
- mseg - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )

**Returns:** -1 on error, or the number of Physical Segments

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumPhysicalSegments

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumTransmissionAllocation`

```java
public int getNumTransmissionAllocation(int mseg, int pseg) throws OException
```

Returns the number of Transmission Allocations on a physical segment

**Parameters**
- mseg - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- pseg - the second (physical) sequence number (generally from getNthPhysicalSegmentPhysicalSN )

**Returns:** -1 on error, or the number of Transmission Allocations

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumTransmissionAllocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumLossAccounting`

```java
public int getNumLossAccounting(int mseg, int pseg) throws OException
```

Returns the number of Loss Accounting on a physical segment

**Parameters**
- mseg - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- pseg - the second (physical) sequence number (generally from getNthPhysicalSegmentPhysicalSN )

**Returns:** -1 on error, or the number of Loss Accounting

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumLossAccounting

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumMiscInfo`

```java
public int getNumMiscInfo(int mseg) throws OException
```

No description documented.

**Parameters**
- mseg -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumMiscInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumMiscInfo`

```java
public int getNumMiscInfo(int mseg, int pseg) throws OException
```

Returns the number of Misc Infos on a physical or market segment

**Parameters**
- mseg - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- pseg - optional, the second (physical) sequence number (generally from getNthPhysicalSegmentPhysicalSN )

**Returns:** -1 on error, or the number of Misc Infos

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumMiscInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `getNumSchedulingEntities`

```java
public int getNumSchedulingEntities(int mseg, int pseg) throws OException
```

Returns the number of Scheduling Entities on a physical segment

**Parameters**
- mseg - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- pseg - the second (physical) sequence number (generally from getNthPhysicalSegmentPhysicalSN )

**Returns:** -1 on error, or the number of Scheduling Entities

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_GetNumSchedulingEntities

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `destroy`

```java
public void destroy() throws OException
```

This function returns the memory allocated by an ETag.

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_Destroy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `clear`

```java
public int clear() throws OException
```

This function restores a valid ETag to the state of calling etagNew .

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success or other OLF_RETURN error codes as appropriate

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_Init

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `process`

```java
public int process() throws OException
```

For the given ETag and for the indicated qualifiers, this function gets the value of the specified ETagf field. Not all qualifiers are applicable to all ETagf fields.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success or other OLF_RETURN error codes as appropriate

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_Process

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `eTagToTable`

```java
public Table eTagToTable() throws OException
```

Creates a Table from an ETag.

**Returns:** A Table made from the ETag or NULL_TABLE if the Table is not valid. This Table should be checked with isTableValid and freed with destroy .

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_ETagToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `eTagIsValid`

```java
public int eTagIsValid() throws OException
```

Checks the validity of an ETag

**Returns:** TRUE if the parameter is a valid ETag. FALSE otherwise (including NULL)

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_ETagIsValid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `setProfileSegments`

```java
public int setProfileSegments( Table condensed_profile_table) throws OException
```

Sets profile quantities into an ETag This may change the sort of the condensed_profile_table.

**Parameters**
- condensed_profile_table - A condensed profile table. See

**Returns:** TRUE if the parameter is a valid ETag. FALSE otherwise (including NULL)

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_SetProfileSegments

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table cnd_pt; etag = ETag.etagNew(); if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } cnd_pt = Table.tableNew("CondensedProfileTable"); cnd_pt.addCol("market_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("physical_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("profile_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("gmt_starting_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("gmt_stopping_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("loc_starting_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("loc_stopping_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("por_volume", COL_TYPE_ENUM.COL_DOUBLE); cnd_pt.addCol("pod_volume", COL_TYPE_ENUM.COL_DOUBLE); cnd_pt.addCol("ramp_start", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("ramp_stop", COL_TYPE_ENUM.COL_INT); cnd_pt.addRowsWithValues("0,0,0,,,,, 100.0, 98.0, 12.0, 8.0"); cnd_pt.setDateTimeByParts("gmt_starting_period", 1, OCalendar.today(), 5*3600); cnd_pt.setDateTimeByParts("gmt_stopping_period", 1, 1 + OCalendar.today(), 5*3600); cnd_pt.setDateTimeByParts("loc_starting_period", 1, OCalendar.today(), 0); cnd_pt.setDateTimeByParts("loc_stopping_period", 1, 1 + OCalendar.today(), 0); etag.setProfileSegments(cnd_pt); // use the etag more etag.destroy(); cnd_pt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table) throws OException
```

No description documented.

**Parameters**
- fields_table -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table, ODateTime loc_start_dt) throws OException
```

No description documented.

**Parameters**
- fields_table -
- loc_start_dt -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table, ODateTime loc_start_dt, ODateTime loc_stop_dt) throws OException
```

No description documented.

**Parameters**
- fields_table -
- loc_start_dt -
- loc_stop_dt -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table, ODateTime loc_start_dt, ODateTime loc_stop_dt, int ms_sn) throws OException
```

No description documented.

**Parameters**
- fields_table -
- loc_start_dt -
- loc_stop_dt -
- ms_sn -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table, ODateTime loc_start_dt, ODateTime loc_stop_dt, int ms_sn, int ps_sn) throws OException
```

No description documented.

**Parameters**
- fields_table -
- loc_start_dt -
- loc_stop_dt -
- ms_sn -
- ps_sn -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn, p_sn); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `getProfileTable`

```java
public Table getProfileTable( Table fields_table, ODateTime loc_start_dt, ODateTime loc_stop_dt, int ms_sn, int ps_sn, int ta_sn) throws OException
```

This function returns a new Table with the profile information and the ETGF seqence numbers of the profile informatin in seperate tables. The return of this should be freed by the script with destroy , which will also destroy the internal tables.

**Parameters**
- fields_table - (optional) A table of 1 int column with any set of the values ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF, ETAGF_FIELD.ETAGF_PROFILE_INFO_RAMP_START, ETAGF_FIELD.ETAGF_PROFILE_INFO_RAMP_STOP. If NULL_TABLE or absent, all will be returned
- loc_start_dt - (optional) in the time zone of the etag, the first time to show in the profile. If absent, midnight today
- loc_stop_dt - (optional) in the time zone of the etag, the last time to show in the profile. If absent, midnight tommorow
- ms_sn - (optional) the ETag market segment sequence number, if absent all market segments
- ps_sn - (optional) the ETag physical segment sequence number, if absent all physical segment on the market segment.
- ta_sn - (optional) the ETag transmission allocation segment sequence number, if absent all transmission allocations on the physical segment.

**Returns:** Table to table of two tables, one ("Expanded Profile Table") with the profile information, one ("Profile Reference Table") with the sequence numbers for those columns.

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAG_GetProfileTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn, p_sn, 0); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }

### `tableGetETag`

```java
public static ETag tableGetETag( Table t, int col, int row) throws OException
```

This function returns the etag pointer residing in the source table at the indicated column and row none

**Parameters**
- t - Source table containing the etag pointer in a column of type COL_TYPE_ENUM.COL_PTR.
- col - Source table column number.
- row - Source table row number.

**Returns:** etag pointer

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_GetETag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); } }

### `tableGetETag`

```java
public static ETag tableGetETag( Table t, java.lang.String colname, int row) throws OException
```

This function returns the ETag residing in the source table at the indicated column and row

**Parameters**
- t - Source table containing the ETag in a column of type COL_TYPE_ENUM.COL_PTR.
- colname - Source table column name.
- row - Source table row number.

**Returns:** an ETag or ETAG_NULL

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_GetETagN

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); } }

### `etagNew`

```java
public static ETag etagNew() throws OException
```

This function returns a new ETag The return of this should be checked with eTagIsValid and freed by the script with destroy .

**Returns:** a new ETag

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_New

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `load`

```java
public static ETag load(int etag_id) throws OException
```

No description documented.

**Parameters**
- etag_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_Load

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `load`

```java
public static ETag load(int etag_id, int delivery_id) throws OException
```

This function provides a consistent means for adding and deleting rows to tables The return of this should be checked with eTagIsValid and freed by the script with destroy .

**Parameters**
- etag_id - The internal id of the etag to load or 0 if using a delivery id.
- delivery_id - optional: the related pMotion delivery id of the ETag to load.

**Returns:** the ETag, or ETAG_NULL

**Throws**
- OException

**AvsFunction:** SCRIPT_ETag_Load

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id, 0); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }

### `publishedIDFromEndurID`

```java
public static int publishedIDFromEndurID(int nerc_table_id, int endur_id) throws OException
```

Lookup into the NERC Registry tables to convert from Endur internal id into publicly published values. nerc_table_id must be one of the following: SHM_USR_TABLES_ENUM.NERC_TRANSMISSION_PROVIDER_TABLE SHM_USR_TABLES_ENUM.NERC_PSE_TABLE SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TYPE_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_ROLE_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_ROLE_TABLE The NERC table must be configured with the admin manager to contain the lookup inforation between the NERC id and the Endur ID

**Parameters**
- nerc_table_id - The Nerc table, see valid choices below.
- endur_id - The endur ID used with pMotion

**Returns:** -1 on error, otherwise the NERC value.

**Throws**
- OException

**AvsFunction:** NERC_PublishedIDFromEndurID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int nerc_id; nerc_id = ETag.publishedIDFromEndurID(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt(), 20010); Util.exitSucceed(); } }

### `endurIDFromPublishedID`

```java
public static int endurIDFromPublishedID(int nerc_table_id, int nerc_id) throws OException
```

Lookup into the NERC Registry tables to convert from Endur internal id into publicly published values. nerc_table_id must be one of the following: SHM_USR_TABLES_ENUM.NERC_TRANSMISSION_PROVIDER_TABLE SHM_USR_TABLES_ENUM.NERC_PSE_TABLE SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TYPE_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_ROLE_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_ROLE_TABLE The NERC table must be configured with the admin manager to contain the lookup inforation between the NERC id and the Endur ID

**Parameters**
- nerc_table_id - The NERC table, see valid choices below.
- nerc_id - The published NERC id

**Returns:** -1 on error, otherwise the internal Endur value.

**Throws**
- OException

**AvsFunction:** NERC_EndurIDFromPublishedID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int endur_id; endur_id = ETag.endurIDFromPublishedID(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt(), 635); Util.exitSucceed(); } }

### `retrieveTable`

```java
public static Table retrieveTable(int nerc_table_id) throws OException
```

Retreive a copy of the NERC Registry tables. nerc_table_id must be one of the following: SHM_USR_TABLES_ENUM.NERC_TRANSMISSION_PROVIDER_TABLE SHM_USR_TABLES_ENUM.NERC_PSE_TABLE SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TABLE SHM_USR_TABLES_ENUM.NERC_PRODUCT_TYPE_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_POR_POD_ROLE_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_POINT_TABLE SHM_USR_TABLES_ENUM.NERC_SOURCE_SINK_ROLE_TABLE SHM_USR_TABLES_ENUM.NERC_SECURITY_COORDINATOR_TABLE

**Parameters**
- nerc_table_id - The NERC table, see valid choices below.

**Returns:** NULL on error, otherwise a copy of the Registry table. The script SHOULD dispose of this table with destroy

**Throws**
- OException

**AvsFunction:** NERC_RetreiveTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table nerc_t; nerc_t = ETag.retrieveTable(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt()); nerc_t.viewTable(); // use nerc_t nerc_t.destroy(); Util.exitSucceed(); } }

### `parseW3CDuration`

```java
public static int parseW3CDuration(java.lang.String input, ODateTime dt) throws OException
```

No description documented.

**Parameters**
- input -
- dt -

**Throws**
- OException

**AvsFunction:** SCRIPT_ParseW3CDuration

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; String duration_str; dt = ODateTime.dtNew(); duration_str = "P1Y2MT20H"; OConsole.oprint ("Today: " + OCalendar.today() + "\n"); if (ETag.parseW3CDuration(duration_str, dt) > 0){ OConsole.oprint("first result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); duration_str = "PT6H"; ETag.parseW3CDuration (duration_str, dt, dt); OConsole.oprint("second result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); } Util.exitSucceed(); } }

### `parseW3CDuration`

```java
public static int parseW3CDuration(java.lang.String input, ODateTime dt, ODateTime datetime_origin) throws OException
```

DateTime durations as specified by W3C for XML/XSD see: http://www.w3.org/TR/xmlschema-2/#isoformats and: http://www.w3schools.com/schema/schema_dtypes_date.asp

**Parameters**
- input - The duration string
- dt - the first (market) sequence number (generally from getNthPhysicalSegmentMarketSN )
- datetime_origin - optional, a reference date time to use, may be the same as dt.

**Returns:** < 0 on error. contents of dt undefined. 1 if date only is set 2 if date and time is set

**Throws**
- OException

**AvsFunction:** SCRIPT_ParseW3CDuration

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; String duration_str; dt = ODateTime.dtNew(); duration_str = "P1Y2MT20H"; OConsole.oprint ("Today: " + OCalendar.today() + "\n"); if (ETag.parseW3CDuration(duration_str, dt) > 0){ OConsole.oprint("first result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); duration_str = "PT6H"; ETag.parseW3CDuration (duration_str, dt, dt); OConsole.oprint("second result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); } Util.exitSucceed(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag (argt, "nerc_etag", 1); etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes", -1, -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_MARKET_SEGMENT.toInt(), 1, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt(), -1, -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; String field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; int field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, ""); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; double field; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); field = etag.getFieldDouble(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", -1, -1, -1, -1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table cnd_pt; etag = ETag.etagNew(); if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } cnd_pt = Table.tableNew("CondensedProfileTable"); cnd_pt.addCol("market_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("physical_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("profile_segment_num", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("gmt_starting_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("gmt_stopping_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("loc_starting_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("loc_stopping_period", COL_TYPE_ENUM.COL_DATE_TIME); cnd_pt.addCol("por_volume", COL_TYPE_ENUM.COL_DOUBLE); cnd_pt.addCol("pod_volume", COL_TYPE_ENUM.COL_DOUBLE); cnd_pt.addCol("ramp_start", COL_TYPE_ENUM.COL_INT); cnd_pt.addCol("ramp_stop", COL_TYPE_ENUM.COL_INT); cnd_pt.addRowsWithValues("0,0,0,,,,, 100.0, 98.0, 12.0, 8.0"); cnd_pt.setDateTimeByParts("gmt_starting_period", 1, OCalendar.today(), 5*3600); cnd_pt.setDateTimeByParts("gmt_stopping_period", 1, 1 + OCalendar.today(), 5*3600); cnd_pt.setDateTimeByParts("loc_starting_period", 1, OCalendar.today(), 0); cnd_pt.setDateTimeByParts("loc_stopping_period", 1, 1 + OCalendar.today(), 0); etag.setProfileSegments(cnd_pt); // use the etag more etag.destroy(); cnd_pt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn, p_sn); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt, profile_table, fields_table; int num_msegs, num_psegs, m_sn, p_sn, etag_id; ODateTime loc_start_dt, loc_stop_dt; loc_start_dt = ODateTime.dtNew(); loc_stop_dt = ODateTime.dtNew(); argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid(etag_table) == 0){ // handle the error Util.exitFail(); } fields_table = Table.tableNew(); fields_table.addCol("Field", COL_TYPE_ENUM.COL_INT); fields_table.addNumRows(5); fields_table.setCellInt(1, 1, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_INTO.toInt()); fields_table.setCellInt(1, 2, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_LOSS.toInt()); fields_table.setCellInt(1, 3, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_OUTOF.toInt()); fields_table.setCellInt(1, 4, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POD.toInt()); fields_table.setCellInt(1, 5, ETAGF_FIELD.ETAGF_PROFILE_TRANSMISSION_POR.toInt()); profile_table = etag.getProfileTable(fields_table, loc_start_dt, loc_stop_dt, m_sn, p_sn, 0); profile_table.viewTable(); profile_table.destroy(); etag_table.viewTable(); etag_table.destroy(); etag.destroy(); loc_start_dt.destroy(); loc_stop_dt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, 1, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt; argt = context.getArgumentsTable(); etag = ETag.tableGetETag(argt, "nerc_etag", 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table etag_table, argt; int num_msegs, num_psegs, m_sn, p_sn, etag_id; argt = context.getArgumentsTable(); etag_id = argt.getInt("etag_id", 1); if (etag_id > 0){ etag = ETag.load(etag_id, 0); } else { etag = ETag.etagNew(); } if (etag.eTagIsValid() == 0){ // handle the error Util.exitFail(); } etag.setField(ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, "", "yes"); num_msegs = etag.getTotalNumMarketSegments(); num_psegs = etag.getTotalNumPhysicalSegments(); m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isMarketSegmentGenOrLoad(m_sn) != 0){ etag.groupAdd(ETAGF_GROUP.ETAGF_GROUP_PHYSICAL_SEGMENT.toInt(), m_sn, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY.toInt()); } m_sn = etag.getNthPhysicalSegmentMarketSN(2); p_sn = etag.getNthPhysicalSegmentPhysicalSN(2); if (etag.isPhysicalSegmentGenOrLoad(m_sn, p_sn) == 0){ int num_ta, num_loss, num_mi, num_se; num_ta = etag.getNumTransmissionAllocation(m_sn, p_sn); num_loss = etag.getNumLossAccounting(m_sn, p_sn); num_mi= etag.getNumMiscInfo(m_sn, p_sn); num_se= etag.getNumSchedulingEntities(m_sn, p_sn); } etag_table = etag.eTagToTable(); if (etag_id > 0){ etag.process(); } etag.clear(); if (Table.isTableValid (etag_table) == 0){ // handle the error Util.exitFail(); } etag_table.viewTable(); etag_table.destroy(); etag.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int nerc_id; nerc_id = ETag.publishedIDFromEndurID(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt(), 20010); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int endur_id; endur_id = ETag.endurIDFromPublishedID(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt(), 635); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table nerc_t; nerc_t = ETag.retrieveTable(SHM_USR_TABLES_ENUM.NERC_CONTROL_AREA_TABLE.toInt()); nerc_t.viewTable(); // use nerc_t nerc_t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; String duration_str; dt = ODateTime.dtNew(); duration_str = "P1Y2MT20H"; OConsole.oprint ("Today: " + OCalendar.today() + "\n"); if (ETag.parseW3CDuration(duration_str, dt) > 0){ OConsole.oprint("first result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); duration_str = "PT6H"; ETag.parseW3CDuration (duration_str, dt, dt); OConsole.oprint("second result Date: " + dt.getDate() + " seconds: " + dt.getTime() + "\n"); } Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `ETag.html`, `ETag_1.html`
