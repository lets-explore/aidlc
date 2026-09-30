# CX_MESSAGE_PRIORITY

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CX_MESSAGE_PRIORITY extends java.lang.Enum< CX_MESSAGE_PRIORITY >`

No class-level description documented.

## Constants

- `CX_MESSAGE_PRIORITY_HIGH`
- `CX_MESSAGE_PRIORITY_HIGHEST`
- `CX_MESSAGE_PRIORITY_LOW`
- `CX_MESSAGE_PRIORITY_LOWEST`
- `CX_MESSAGE_PRIORITY_NORMAL`
- `CX_MESSAGE_PRIORITY_RESERVED_EIGHT`
- `CX_MESSAGE_PRIORITY_RESERVED_NINE`
- `CX_MESSAGE_PRIORITY_RESERVED_ONE`
- `CX_MESSAGE_PRIORITY_RESERVED_SEVEN`
- `CX_MESSAGE_PRIORITY_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static CX_MESSAGE_PRIORITY [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CX_MESSAGE_PRIORITY c : CX_MESSAGE_PRIORITY.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CX_MESSAGE_PRIORITY valueOf(java.lang.String name)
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
public static CX_MESSAGE_PRIORITY fromInt(int id)
```

No description documented.

## Source examples

```java
for (CX_MESSAGE_PRIORITY c : CX_MESSAGE_PRIORITY.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CX_MESSAGE_PRIORITY.html`, `CX_MESSAGE_PRIORITY_1.html`
