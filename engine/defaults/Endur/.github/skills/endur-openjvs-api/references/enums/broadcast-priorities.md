# BROADCAST_PRIORITIES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BROADCAST_PRIORITIES extends java.lang.Enum< BROADCAST_PRIORITIES >`

No class-level description documented.

## Constants

- `HIGH_PRIORITY`
- `NORMAL_PRIORITY`

## Constructors

None documented.

## Methods

### `values`

```java
public static BROADCAST_PRIORITIES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BROADCAST_PRIORITIES c : BROADCAST_PRIORITIES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BROADCAST_PRIORITIES valueOf(java.lang.String name)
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
public static BROADCAST_PRIORITIES fromInt(int id)
```

No description documented.

## Source examples

```java
for (BROADCAST_PRIORITIES c : BROADCAST_PRIORITIES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BROADCAST_PRIORITIES.html`, `BROADCAST_PRIORITIES_1.html`
