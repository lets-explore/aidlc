# VOLUME_TYPE_GROUP

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VOLUME_TYPE_GROUP extends java.lang.Enum< VOLUME_TYPE_GROUP >`

No class-level description documented.

## Constants

- `NUM_VOLUME_TYPE_GROUP`
- `VTG_CRUDE`
- `VTG_GAS`
- `VTG_POWER`

## Constructors

None documented.

## Methods

### `values`

```java
public static VOLUME_TYPE_GROUP [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VOLUME_TYPE_GROUP c : VOLUME_TYPE_GROUP.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VOLUME_TYPE_GROUP valueOf(java.lang.String name)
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
public static VOLUME_TYPE_GROUP fromInt(int id)
```

No description documented.

## Source examples

```java
for (VOLUME_TYPE_GROUP c : VOLUME_TYPE_GROUP.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VOLUME_TYPE_GROUP.html`, `VOLUME_TYPE_GROUP_1.html`
