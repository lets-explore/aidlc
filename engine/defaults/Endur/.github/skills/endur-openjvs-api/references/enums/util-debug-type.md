# UTIL_DEBUG_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum UTIL_DEBUG_TYPE extends java.lang.Enum< UTIL_DEBUG_TYPE >`

No class-level description documented.

## Constants

- `DebugType_ALL`
- `DebugType_BCOM`
- `DebugType_BINSTREAM`
- `DebugType_CE`
- `DebugType_DB`
- `DebugType_DLL_LOAD`
- `DebugType_ECOM`
- `DebugType_ELOG`
- `DebugType_FOUNDATION`
- `DebugType_GENERAL`
- `DebugType_GRID_SCHEDULER`
- `DebugType_IMP_EXP`
- `DebugType_SECURITY_`

## Constructors

None documented.

## Methods

### `values`

```java
public static UTIL_DEBUG_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (UTIL_DEBUG_TYPE c : UTIL_DEBUG_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static UTIL_DEBUG_TYPE valueOf(java.lang.String name)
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
public static UTIL_DEBUG_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (UTIL_DEBUG_TYPE c : UTIL_DEBUG_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `UTIL_DEBUG_TYPE.html`, `UTIL_DEBUG_TYPE_1.html`
