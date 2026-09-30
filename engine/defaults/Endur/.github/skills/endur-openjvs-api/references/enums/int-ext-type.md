# INT_EXT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INT_EXT_TYPE extends java.lang.Enum< INT_EXT_TYPE >`

No class-level description documented.

## Constants

- `EXTERNAL_PARTY`
- `IE_NA`
- `INTERNAL_PARTY`

## Constructors

None documented.

## Methods

### `values`

```java
public static INT_EXT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INT_EXT_TYPE c : INT_EXT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INT_EXT_TYPE valueOf(java.lang.String name)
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
public static INT_EXT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INT_EXT_TYPE c : INT_EXT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INT_EXT_TYPE.html`, `INT_EXT_TYPE_1.html`
