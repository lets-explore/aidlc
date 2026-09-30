# RECON_FILE_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RECON_FILE_STATUS extends java.lang.Enum< RECON_FILE_STATUS >`

No class-level description documented.

## Constants

- `RECON_FILE_STATUS_DUPLICATE`
- `RECON_FILE_STATUS_LOADED`
- `RECON_FILE_STATUS_NUM_TYPES`
- `RECON_FILE_STATUS_REJECTED`
- `RECON_FILE_STATUS_STARTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static RECON_FILE_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RECON_FILE_STATUS c : RECON_FILE_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RECON_FILE_STATUS valueOf(java.lang.String name)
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
public static RECON_FILE_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (RECON_FILE_STATUS c : RECON_FILE_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RECON_FILE_STATUS.html`, `RECON_FILE_STATUS_1.html`
