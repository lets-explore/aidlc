# INPUT_FILE_STATUS_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum INPUT_FILE_STATUS_ENUM extends java.lang.Enum< INPUT_FILE_STATUS_ENUM >`

No class-level description documented.

## Constants

- `INPUT_FILE_STATUS_FAIL_IMPORT`
- `INPUT_FILE_STATUS_FAIL_LOAD`
- `INPUT_FILE_STATUS_FAIL_MAPPING`
- `INPUT_FILE_STATUS_FAIL_PARSING`
- `INPUT_FILE_STATUS_FAIL_VALIDATE`
- `INPUT_FILE_STATUS_GOOD_IMPORT`
- `INPUT_FILE_STATUS_GOOD_LOAD`
- `INPUT_FILE_STATUS_GOOD_VALIDATE`
- `INPUT_FILE_STATUS_LICENSE`
- `INPUT_FILE_STATUS_MANUAL_ENTRY`
- `INPUT_FILE_STATUS_REJECTED`
- `INPUT_FILE_STATUS_RESUBMITTED`
- `INPUT_FILE_STATUS_RETRY_IMPORT`
- `INPUT_FILE_STATUS_RETRY_LOAD`
- `INPUT_FILE_STATUS_RETRY_VALIDATE`
- `INPUT_FILE_STATUS_SPLIT`
- `INPUT_FILE_STATUS_UNKNOWN`
- `INPUT_FILE_STATUS_UNREPORTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static INPUT_FILE_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INPUT_FILE_STATUS_ENUM c : INPUT_FILE_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INPUT_FILE_STATUS_ENUM valueOf(java.lang.String name)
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
public static INPUT_FILE_STATUS_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (INPUT_FILE_STATUS_ENUM c : INPUT_FILE_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INPUT_FILE_STATUS_ENUM.html`, `INPUT_FILE_STATUS_ENUM_2.html`
