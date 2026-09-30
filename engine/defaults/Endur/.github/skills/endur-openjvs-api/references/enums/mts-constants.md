# MTS_CONSTANTS

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_CONSTANTS extends java.lang.Enum< MTS_CONSTANTS >`

No class-level description documented.

## Constants

- `AMR_ACTIVITY_TYPE_SET_DOC_OUTPUT_RETURN_STATUS`
- `INPUT_DATA_STATUS_LOADED_LOCKED`
- `INPUT_DATA_STATUS_MANUAL_ENTRY`
- `INPUT_DATA_STATUS_REF_ONLY`
- `INPUT_DATA_STATUS_REF_ONLY_LOCKED`
- `MTS_ACCOUNT_ID_NONE`
- `MTS_BIG_STRING_DIM`
- `MTS_CE_MTS_CATEGORY`
- `MTS_COMMAND_DIM`
- `MTS_CONF_COMPLETE`
- `MTS_CONF_REJECTED`
- `MTS_CONF_RELEASED`
- `MTS_CONF_RET_SIGNED`
- `MTS_CONF_RET_UNSIGNED`
- `MTS_CURRENCY_ID_NONE`
- `MTS_CUSTOM_TFORM_MAX_NAME_LENGTH`
- `MTS_DEAL_TRACKING_ID_NONE`
- `MTS_DOCUMENT_ID_NONE`
- `MTS_DOCUMENT_VERSION_NONE`
- `MTS_EVENT_ID_NONE`
- `MTS_EVENT_TRACKING_ID_NONE`
- `MTS_EXTERNAL_SYSTEM_SWIFT`
- `MTS_FILE_REF_ID_NONE`
- `MTS_ID_NONE`
- `MTS_JD_NULL`
- `MTS_LABEL_DIM`
- `MTS_LICENSE_SECPRIV_ENUM_ID`
- `MTS_LOOKUP_NOT_FOUND`
- `MTS_MAX_SEQUENCE_NUMBER`
- `MTS_MAX_STATEMENT_NUMBER`
- `MTS_MIN_SEQUENCE_NUMBER`
- `MTS_MIN_STATEMENT_NUMBER`
- `MTS_MSG_TYPE_UNKNOWN`
- `MTS_NO_SEQUENCE_NUMBER`
- `MTS_PARSER_METHOD_MAP_MAX_METHODS`
- `MTS_PARTY_ID_NONE`
- `MTS_PAYMENT_ID_NONE`
- `MTS_QUERY_GROUP_ID_NONE`
- `MTS_QUERY_ID_NONE`
- `MTS_RECON_ID_NONE`
- `MTS_ROW_DELETED_STATUS`
- `MTS_ROW_HIDE_STATUS_HIDE`
- `MTS_ROW_HIDE_STATUS_VISIBLE`
- `MTS_ROW_MODIFIED_STATUS`
- `MTS_ROW_UNCHANGED_STATUS`
- `MTS_SCRIPT_ID_NONE`
- `MTS_SEQUENCE_NUMBER_NOT_SET`
- `MTS_STLDOC_SEND_STATUS_PASSED`
- `MTS_STLDOC_STATUS_BAD_TRANSITION`
- `MTS_STLDOC_STATUS_NOTFOUND`
- `MTS_STLDOC_STATUS_UPDATED`
- `MTS_TRAN_TYPE_NONE`
- `MTS_TRANSACTION_ID_NONE`
- `MTS_TRANSACTION_STATUS_NONE`
- `MTS_VARCHAR_DIM`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_CONSTANTS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_CONSTANTS c : MTS_CONSTANTS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_CONSTANTS valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `jvsValue`

```java
public final int jvsValue()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `fromInt`

```java
public static MTS_CONSTANTS fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_CONSTANTS c : MTS_CONSTANTS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_CONSTANTS.html`, `MTS_CONSTANTS_1.html`
