# NOM_CYCLE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOM_CYCLE_ENUM extends java.lang.Enum< NOM_CYCLE_ENUM >`

No class-level description documented.

## Constants

- `NOM_CYCLE_EVE`
- `NOM_CYCLE_ID1`
- `NOM_CYCLE_ID2`
- `NOM_CYCLE_ID3`
- `NOM_CYCLE_IDL`
- `NOM_CYCLE_NONE`
- `NOM_CYCLE_POST`
- `NOM_CYCLE_RETRO`
- `NOM_CYCLE_TD8`
- `NOM_CYCLE_TIM`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOM_CYCLE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOM_CYCLE_ENUM c : NOM_CYCLE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOM_CYCLE_ENUM valueOf(java.lang.String name)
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
public static NOM_CYCLE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOM_CYCLE_ENUM c : NOM_CYCLE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOM_CYCLE_ENUM.html`, `NOM_CYCLE_ENUM_1.html`
