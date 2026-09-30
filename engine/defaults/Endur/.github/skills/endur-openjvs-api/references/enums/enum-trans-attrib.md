# ENUM_TRANS_ATTRIB

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_TRANS_ATTRIB extends java.lang.Enum< ENUM_TRANS_ATTRIB >`

No class-level description documented.

## Constants

- `E_TA_ACTIVE`
- `E_TA_FORMAT`
- `E_TA_ID`
- `E_TA_MAX_ENUM`
- `E_TA_MENU`
- `E_TA_NONE`
- `E_TA_READ_ONLY`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_TRANS_ATTRIB [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_TRANS_ATTRIB c : ENUM_TRANS_ATTRIB.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_TRANS_ATTRIB valueOf(java.lang.String name)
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
public static ENUM_TRANS_ATTRIB fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_TRANS_ATTRIB c : ENUM_TRANS_ATTRIB.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_TRANS_ATTRIB.html`, `ENUM_TRANS_ATTRIB_1.html`
