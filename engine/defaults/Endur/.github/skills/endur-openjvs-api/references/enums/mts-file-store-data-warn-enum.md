# MTS_FILE_STORE_DATA_WARN_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MTS_FILE_STORE_DATA_WARN_ENUM extends java.lang.Enum< MTS_FILE_STORE_DATA_WARN_ENUM >`

No class-level description documented.

## Constants

- `FSDW_ACCOUNT_IS_NOT_ON_EXPECTED_LIST`
- `FSDW_BACKUP_FOLDER_CANNOT_BE_CREATED`
- `FSDW_BANK_HOLIDAY`
- `FSDW_BULK_FILE_SPLITTER`
- `FSDW_CANNOT_INSERT_FILE_DATA`
- `FSDW_CONNEX_MESSAGE_BROKER`
- `FSDW_CONNEX_MESSAGE_CHAINING`
- `FSDW_CONNEX_MESSAGE_HOSPITAL`
- `FSDW_COULD_NOT_PARSE_FILE`
- `FSDW_CUSTOM_PARSER`
- `FSDW_EMPTY_MESSAGE`
- `FSDW_EXPECTED_FILE_PATH_NOT_FOUND`
- `FSDW_FILE_DECRYPTION_ERROR`
- `FSDW_FILE_IS_NOT_THE_EXPECTED_TYPE`
- `FSDW_INTEGRITY_CHECK_COULD_NOT_VALIDATE_FILE`
- `FSDW_INTEGRITY_CHECK_DUPLICATE_FILE`
- `FSDW_INTEGRITY_CHECK_EXPECTED_ACCOUNT_PRESENT`
- `FSDW_INTEGRITY_CHECK_FILE_ID_OUT_OF_SEQUENCE_EARLIER`
- `FSDW_INTEGRITY_CHECK_FILE_ID_OUT_OF_SEQUENCE_LATER`
- `FSDW_INTEGRITY_CHECK_MISSING_ACCOUNT`
- `FSDW_INTEGRITY_CHECK_MISSING_CLOSING_BALANCE`
- `FSDW_INTEGRITY_CHECK_MISSING_OPENING_BALANCE`
- `FSDW_INTEGRITY_CHECK_STATEMENT_TYPE_INVALID`
- `FSDW_INTEGRITY_CHECK_UNIDENTIFIED_ACCOUNT`
- `FSDW_INTEGRITY_CHECK_UNIDENTIFIED_SENDER`
- `FSDW_LICENSE_KEY_FAILURE`
- `FSDW_LOAD_FAILED`
- `FSDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_IMPORT`
- `FSDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_LOAD`
- `FSDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_VALIDATE`
- `FSDW_MESSAGE_ENRICHMENT`
- `FSDW_MESSAGE_LOADING`
- `FSDW_MESSAGE_MAPPING`
- `FSDW_MESSAGE_VALIDATION`
- `FSDW_NO_ACTIVITY`
- `FSDW_PARSE_ERROR_ACCOUNT_ID_NOT_FOUND`
- `FSDW_PARSE_ERROR_CURRENCY_ID_NOT_FOUND`
- `FSDW_PARSE_ERROR_FILE_CONTROL_TOTAL_OUT_OF_BALANCE`
- `FSDW_PARSE_ERROR_HOLDER_ID_NOT_FOUND`
- `FSDW_PARSE_ERROR_PROOF_OF_CASH_VARIANCE_ERROR`
- `FSDW_PARSE_ERROR_TRAN_CODE_NOT_FOUND`
- `FSDW_SECURITY_CHECK_FAILURE`
- `FSDW_SUCCESSFUL_FILE_IMPORT`
- `FSDW_SUCCESSFUL_INTEGRITY_CHECK`
- `FSDW_SUCCESSFUL_PARSING`
- `FSDW_TECHNICAL_ISSUES`
- `FSDW_UNEXPECTED_FILE`
- `FSDW_UNKNOWN`
- `FSDW_UNKNOWN_FILE_IMPORT_STATUS`
- `FSDW_UNKNOWN_FILE_VALIDATION_ERROR`
- `FSDW_UNKNOWN_ISSUE`
- `FSDW_UNKNOWN_PARSING_ERROR`
- `FSDW_VOLANTE_DIRECTOR`
- `FSDW_VOLANTE_EXTENSION_PARSER`
- `FSDW_VOLANTE_STANDARD_PARSER`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_FILE_STORE_DATA_WARN_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_FILE_STORE_DATA_WARN_ENUM c : MTS_FILE_STORE_DATA_WARN_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_FILE_STORE_DATA_WARN_ENUM valueOf(java.lang.String name)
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
public static MTS_FILE_STORE_DATA_WARN_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_FILE_STORE_DATA_WARN_ENUM c : MTS_FILE_STORE_DATA_WARN_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_FILE_STORE_DATA_WARN_ENUM.html`, `MTS_FILE_STORE_DATA_WARN_ENUM_1.html`
