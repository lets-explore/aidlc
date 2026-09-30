# TRAN_INFO_DATA_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_INFO_DATA_TYPE_ENUM extends java.lang.Enum< TRAN_INFO_DATA_TYPE_ENUM >`

No class-level description documented.

## Constants

- `PARTY_INFO_CLOB_STRING`
- `PARTY_INFO_ENCRYPTED_STRING`
- `TRAN_INFO_BOOL`
- `TRAN_INFO_DATE`
- `TRAN_INFO_DATE_TIME`
- `TRAN_INFO_DOUBLE`
- `TRAN_INFO_FILE_LIST`
- `TRAN_INFO_INT`
- `TRAN_INFO_PERSONNEL_LIST`
- `TRAN_INFO_REFERENCE_LIST`
- `TRAN_INFO_STRING`
- `TRAN_INFO_SYS_PICK_LIST`
- `TRAN_INFO_TIME`
- `TRAN_INFO_TYPE_MEASURE_LOWER_VALUE`
- `TRAN_INFO_TYPE_PICKLIST_DOUBLE`
- `TRAN_INFO_UNKNOWN`
- `TRAN_INFO_UNSIGNED_INT`
- `TRAN_INFO_USER_PICK_LIST`
- `TRAN_INFO_USER_TABLE`
- `TRAN_INFO_USER_TABLE_DATE_TIME`
- `TRAN_INFO_USER_TABLE_DOUBLE`
- `TRAN_INFO_USER_TABLE_INT`
- `TRAN_INFO_USER_TABLE_STRING`
- `TRAN_INFO_UT_PICKLIST_INT`
- `TRAN_INFO_UT_PICKLIST_STRING`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_INFO_DATA_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_INFO_DATA_TYPE_ENUM c : TRAN_INFO_DATA_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_INFO_DATA_TYPE_ENUM valueOf(java.lang.String name)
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

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static TRAN_INFO_DATA_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_INFO_DATA_TYPE_ENUM c : TRAN_INFO_DATA_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_INFO_DATA_TYPE_ENUM.html`, `TRAN_INFO_DATA_TYPE_ENUM_1.html`
