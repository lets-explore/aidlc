# OPTION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OPTION_TYPE extends java.lang.Enum< OPTION_TYPE >`

No class-level description documented.

## Constants

- `OPTION_TYPE_AMERICAN`
- `OPTION_TYPE_BERMUDAN`
- `OPTION_TYPE_EUROPEAN`

## Constructors

None documented.

## Methods

### `values`

```java
public static OPTION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OPTION_TYPE c : OPTION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OPTION_TYPE valueOf(java.lang.String name)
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
public static OPTION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OPTION_TYPE c : OPTION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OPTION_TYPE.html`, `OPTION_TYPE_1.html`
