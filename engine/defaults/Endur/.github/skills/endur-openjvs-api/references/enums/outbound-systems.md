# OUTBOUND_SYSTEMS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OUTBOUND_SYSTEMS extends java.lang.Enum< OUTBOUND_SYSTEMS >`

No class-level description documented.

## Constants

- `NUM_OUTBOUND_SYSTEMS`
- `OUTBOUND_EXCH`
- `OUTBOUND_EXT_SYS`
- `OUTBOUND_MQ`
- `OUTBOUND_NOTES`
- `OUTBOUND_RV`
- `OUTBOUND_TRACE`

## Constructors

None documented.

## Methods

### `values`

```java
public static OUTBOUND_SYSTEMS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OUTBOUND_SYSTEMS c : OUTBOUND_SYSTEMS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OUTBOUND_SYSTEMS valueOf(java.lang.String name)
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
public static OUTBOUND_SYSTEMS fromInt(int id)
```

No description documented.

## Source examples

```java
for (OUTBOUND_SYSTEMS c : OUTBOUND_SYSTEMS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OUTBOUND_SYSTEMS.html`, `OUTBOUND_SYSTEMS_1.html`
