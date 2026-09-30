# AMR_MATCH_STATUS

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum AMR_MATCH_STATUS extends java.lang.Enum< AMR_MATCH_STATUS >`

No class-level description documented.

## Constants

- `AMR_MATCH_STATUS_CONSTANT_MISMATCH`
- `AMR_MATCH_STATUS_DUPLICATE`
- `AMR_MATCH_STATUS_DUPLICATE_DISCREPANCY`
- `AMR_MATCH_STATUS_DUPLICATE_MATCH`
- `AMR_MATCH_STATUS_DUPLICATE_WITHIN_TOLERANCE`
- `AMR_MATCH_STATUS_FILTERED`
- `AMR_MATCH_STATUS_MANUALLY_MATCHED`
- `AMR_MATCH_STATUS_MATCHED`
- `AMR_MATCH_STATUS_MATCHED_SAME_SIDE`
- `AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE`
- `AMR_MATCH_STATUS_NETTING`
- `AMR_MATCH_STATUS_UNMATCHED`
- `AMR_MATCH_STATUS_USER_DEFINED`
- `AMR_MATCH_STATUS_VALUE_DISCREPANCY`

## Constructors

None documented.

## Methods

### `values`

```java
public static AMR_MATCH_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (AMR_MATCH_STATUS c : AMR_MATCH_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static AMR_MATCH_STATUS valueOf(java.lang.String name)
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
public static AMR_MATCH_STATUS fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (AMR_MATCH_STATUS c : AMR_MATCH_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `AMR_MATCH_STATUS.html`, `AMR_MATCH_STATUS_2.html`
