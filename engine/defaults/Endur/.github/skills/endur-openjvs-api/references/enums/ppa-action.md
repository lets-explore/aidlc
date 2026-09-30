# PPA_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PPA_ACTION extends java.lang.Enum< PPA_ACTION >`

No class-level description documented.

## Constants

- `PPA_ACTION_BLOCK_MODS`
- `PPA_ACTION_GENERATE_PPA`
- `PPA_ACTION_NONE`

## Constructors

None documented.

## Methods

### `values`

```java
public static PPA_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PPA_ACTION c : PPA_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PPA_ACTION valueOf(java.lang.String name)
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
public static PPA_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (PPA_ACTION c : PPA_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PPA_ACTION.html`, `PPA_ACTION_1.html`
