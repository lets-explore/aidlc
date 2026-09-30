# ENUM_OC_ACT_DATA_STATE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_OC_ACT_DATA_STATE extends java.lang.Enum< ENUM_OC_ACT_DATA_STATE >`

No class-level description documented.

## Constants

- `OC_ACT_DATA_STATE_ERROR`
- `OC_ACT_DATA_STATE_MAX_ENUM`
- `OC_ACT_DATA_STATE_NONE`
- `OC_ACT_DATA_STATE_PROCESSING`
- `OC_ACT_DATA_STATE_REQUEST`
- `OC_ACT_DATA_STATE_RESPONSE`
- `OC_ACT_DATA_STATE_SUPPORTING`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_OC_ACT_DATA_STATE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_OC_ACT_DATA_STATE c : ENUM_OC_ACT_DATA_STATE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_OC_ACT_DATA_STATE valueOf(java.lang.String name)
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
public static ENUM_OC_ACT_DATA_STATE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_OC_ACT_DATA_STATE c : ENUM_OC_ACT_DATA_STATE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_OC_ACT_DATA_STATE.html`, `ENUM_OC_ACT_DATA_STATE_1.html`
