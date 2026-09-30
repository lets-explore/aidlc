# ENUM_OC_ACT_LOG_LEVEL

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_OC_ACT_LOG_LEVEL extends java.lang.Enum< ENUM_OC_ACT_LOG_LEVEL >`

No class-level description documented.

## Constants

- `OC_ACT_LOG_CHECKPOINT`
- `OC_ACT_LOG_DISABLED`
- `OC_ACT_LOG_ERROR_FATAL`
- `OC_ACT_LOG_ERROR_HIGH`
- `OC_ACT_LOG_INFO_DEBUG_HIGH`
- `OC_ACT_LOG_INFO_DEBUG_LOW`
- `OC_ACT_LOG_INFO_DEBUG_MEDIUM`
- `OC_ACT_LOG_MAX_ENUM`
- `OC_ACT_LOG_WARNING_HIGH`
- `OC_ACT_LOG_WARNING_LOW`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_OC_ACT_LOG_LEVEL [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_OC_ACT_LOG_LEVEL c : ENUM_OC_ACT_LOG_LEVEL.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_OC_ACT_LOG_LEVEL valueOf(java.lang.String name)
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
public static ENUM_OC_ACT_LOG_LEVEL fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_OC_ACT_LOG_LEVEL c : ENUM_OC_ACT_LOG_LEVEL.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_OC_ACT_LOG_LEVEL.html`, `ENUM_OC_ACT_LOG_LEVEL_1.html`
