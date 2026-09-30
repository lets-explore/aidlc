# MTS_DATA_WARN_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_DATA_WARN_ENUM extends java.lang.Enum< MTS_DATA_WARN_ENUM >`

No class-level description documented.

## Constants

- `IDW_ACCOUNT_IS_NOT_ON_EXPECTED_LIST`
- `IDW_BACKUP_FOLDER_CANNOT_BE_CREATED`
- `IDW_BANK_HOLIDAY`
- `IDW_BULK_FILE_SPLITTER`
- `IDW_CANNOT_INSERT_FILE_DATA`
- `IDW_CONNEX_MESSAGE_BROKER`
- `IDW_CONNEX_MESSAGE_CHAINING`
- `IDW_CONNEX_MESSAGE_HOSPITAL`
- `IDW_COULD_NOT_PARSE_FILE`
- `IDW_CUSTOM_PARSER`
- `IDW_EXPECTED_FILE_PATH_NOT_FOUND`
- `IDW_FILE_DECRYPTION_ERROR`
- `IDW_FILE_IS_NOT_THE_EXPECTED_TYPE`
- `IDW_INTEGRITY_CHECK_COULD_NOT_VALIDATE_FILE`
- `IDW_INTEGRITY_CHECK_DUPLICATE_FILE`
- `IDW_INTEGRITY_CHECK_EXPECTED_ACCOUNT_PRESENT`
- `IDW_INTEGRITY_CHECK_FILE_ID_OUT_OF_SEQUENCE_EARLIER`
- `IDW_INTEGRITY_CHECK_FILE_ID_OUT_OF_SEQUENCE_LATER`
- `IDW_INTEGRITY_CHECK_MISSING_ACCOUNT`
- `IDW_INTEGRITY_CHECK_MISSING_CLOSING_BALANCE`
- `IDW_INTEGRITY_CHECK_MISSING_OPENING_BALANCE`
- `IDW_INTEGRITY_CHECK_STATEMENT_TYPE_INVALID`
- `IDW_INTEGRITY_CHECK_UNIDENTIFIED_ACCOUNT`
- `IDW_INTEGRITY_CHECK_UNIDENTIFIED_SENDER`
- `IDW_LICENSE_KEY_FAILURE`
- `IDW_LOAD_FAILED`
- `IDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_IMPORT`
- `IDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_LOAD`
- `IDW_MANUAL_OVERRIDE_STATUS_FAILURE_FILE_VALIDATE`
- `IDW_MESSAGE_ENRICHMENT`
- `IDW_MESSAGE_LOADING`
- `IDW_MESSAGE_MAPPING`
- `IDW_MESSAGE_VALIDATION`
- `IDW_NO_ACTIVITY`
- `IDW_PARSE_ERROR_ACCOUNT_ID_NOT_FOUND`
- `IDW_PARSE_ERROR_CURRENCY_ID_NOT_FOUND`
- `IDW_PARSE_ERROR_FILE_CONTROL_TOTAL_OUT_OF_BALANCE`
- `IDW_PARSE_ERROR_HOLDER_ID_NOT_FOUND`
- `IDW_PARSE_ERROR_PROOF_OF_CASH_VARIANCE_ERROR`
- `IDW_PARSE_ERROR_TRAN_CODE_NOT_FOUND`
- `IDW_SUCCESSFUL_FILE_IMPORT`
- `IDW_SUCCESSFUL_INTEGRITY_CHECK`
- `IDW_SUCCESSFUL_PARSING`
- `IDW_TECHNICAL_ISSUES`
- `IDW_UNEXPECTED_FILE`
- `IDW_UNKNOWN`
- `IDW_UNKNOWN_FILE_IMPORT_STATUS`
- `IDW_UNKNOWN_FILE_VALIDATION_ERROR`
- `IDW_UNKNOWN_ISSUE`
- `IDW_UNKNOWN_PARSING_ERROR`
- `IDW_VOLANTE_DIRECTOR`
- `IDW_VOLANTE_EXTENSION_PARSER`
- `IDW_VOLANTE_STANDARD_PARSER`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_DATA_WARN_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_DATA_WARN_ENUM c : MTS_DATA_WARN_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_DATA_WARN_ENUM valueOf(java.lang.String name)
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
public static MTS_DATA_WARN_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_DATA_WARN_ENUM c : MTS_DATA_WARN_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_DATA_WARN_ENUM.html`, `MTS_DATA_WARN_ENUM_1.html`
