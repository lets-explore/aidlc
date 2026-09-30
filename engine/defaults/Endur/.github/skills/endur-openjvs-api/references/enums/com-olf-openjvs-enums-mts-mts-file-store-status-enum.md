# MTS_FILE_STORE_STATUS_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_FILE_STORE_STATUS_ENUM extends java.lang.Enum< MTS_FILE_STORE_STATUS_ENUM >`

No class-level description documented.

## Constants

- `FILE_STORE_STATUS_FAIL_IMPORT`
- `FILE_STORE_STATUS_FAIL_LOAD`
- `FILE_STORE_STATUS_FAIL_MAPPING`
- `FILE_STORE_STATUS_FAIL_PARSING`
- `FILE_STORE_STATUS_FAIL_VALIDATE`
- `FILE_STORE_STATUS_GOOD_IMPORT`
- `FILE_STORE_STATUS_GOOD_LOAD`
- `FILE_STORE_STATUS_GOOD_VALIDATE`
- `FILE_STORE_STATUS_LICENSE`
- `FILE_STORE_STATUS_MANUAL_ENTRY`
- `FILE_STORE_STATUS_REJECTED`
- `FILE_STORE_STATUS_RESUBMITTED`
- `FILE_STORE_STATUS_RETRY_IMPORT`
- `FILE_STORE_STATUS_RETRY_LOAD`
- `FILE_STORE_STATUS_RETRY_VALIDATE`
- `FILE_STORE_STATUS_SPLIT`
- `FILE_STORE_STATUS_UNKNOWN`
- `FILE_STORE_STATUS_UNREPORTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_FILE_STORE_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_FILE_STORE_STATUS_ENUM c : MTS_FILE_STORE_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_FILE_STORE_STATUS_ENUM valueOf(java.lang.String name)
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
public static MTS_FILE_STORE_STATUS_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_FILE_STORE_STATUS_ENUM c : MTS_FILE_STORE_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_FILE_STORE_STATUS_ENUM_1.html`, `MTS_FILE_STORE_STATUS_ENUM_3.html`
