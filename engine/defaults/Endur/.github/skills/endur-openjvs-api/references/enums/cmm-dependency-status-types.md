# CMM_DEPENDENCY_STATUS_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CMM_DEPENDENCY_STATUS_TYPES extends java.lang.Enum< CMM_DEPENDENCY_STATUS_TYPES >`

No class-level description documented.

## Constants

- `CMMDST_STATUS_EXPORT_MISSING_AND_NON_CMM_COMPLIANT`
- `CMMDST_STATUS_EXPORT_MISSING_MANUAL`
- `CMMDST_STATUS_EXPORT_NON_CMM_COMPLIANT`
- `CMMDST_STATUS_FATAL_PROCESSING_ERROR`
- `CMMDST_STATUS_IMPORT_MISSING_DEPENDENCY_ITEMS_ERROR`
- `CMMDST_STATUS_OK`
- `CMMDST_TOTAL_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static CMM_DEPENDENCY_STATUS_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CMM_DEPENDENCY_STATUS_TYPES c : CMM_DEPENDENCY_STATUS_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CMM_DEPENDENCY_STATUS_TYPES valueOf(java.lang.String name)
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
public static CMM_DEPENDENCY_STATUS_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (CMM_DEPENDENCY_STATUS_TYPES c : CMM_DEPENDENCY_STATUS_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CMM_DEPENDENCY_STATUS_TYPES.html`, `CMM_DEPENDENCY_STATUS_TYPES_1.html`
