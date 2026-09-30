# VIF_CONFIGURATION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VIF_CONFIGURATION_TYPE extends java.lang.Enum< VIF_CONFIGURATION_TYPE >`

No class-level description documented.

## Constants

- `DMM_TEMPLATE_VIF_CONFIGURATION_TYPE`
- `DMM_VIF_CONFIGURATION_TYPE`
- `NONE_VIF_CONFIGURATION_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static VIF_CONFIGURATION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VIF_CONFIGURATION_TYPE c : VIF_CONFIGURATION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VIF_CONFIGURATION_TYPE valueOf(java.lang.String name)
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
public static VIF_CONFIGURATION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (VIF_CONFIGURATION_TYPE c : VIF_CONFIGURATION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VIF_CONFIGURATION_TYPE.html`, `VIF_CONFIGURATION_TYPE_1.html`
