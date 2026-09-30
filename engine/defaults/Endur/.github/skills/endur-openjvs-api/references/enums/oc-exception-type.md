# OC_EXCEPTION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OC_EXCEPTION_TYPE extends java.lang.Enum< OC_EXCEPTION_TYPE >`

No class-level description documented.

## Constants

- `EXCEPTION_TYPE_BUSINESS`
- `EXCEPTION_TYPE_FRAMEWORK`
- `EXCEPTION_TYPE_NONE`

## Constructors

None documented.

## Methods

### `values`

```java
public static OC_EXCEPTION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OC_EXCEPTION_TYPE c : OC_EXCEPTION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OC_EXCEPTION_TYPE valueOf(java.lang.String name)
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
public static OC_EXCEPTION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OC_EXCEPTION_TYPE c : OC_EXCEPTION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OC_EXCEPTION_TYPE.html`, `OC_EXCEPTION_TYPE_1.html`
