# MTS_RECON_STATUS_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_RECON_STATUS_ENUM extends java.lang.Enum< MTS_RECON_STATUS_ENUM >`

No class-level description documented.

## Constants

- `MTS_RECON_STATUS_AMENDED`
- `MTS_RECON_STATUS_APPROVED`
- `MTS_RECON_STATUS_ATTEMPTED_MATCH`
- `MTS_RECON_STATUS_COMPLETE`
- `MTS_RECON_STATUS_DUPLICATE`
- `MTS_RECON_STATUS_DUPLICATE_CHECK_PENDING`
- `MTS_RECON_STATUS_INCOMPLETE`
- `MTS_RECON_STATUS_INCREASED`
- `MTS_RECON_STATUS_LAST_ENUM`
- `MTS_RECON_STATUS_MATCHED`
- `MTS_RECON_STATUS_NONE`
- `MTS_RECON_STATUS_OVERPAID`
- `MTS_RECON_STATUS_PAID`
- `MTS_RECON_STATUS_PARTIAL`
- `MTS_RECON_STATUS_PROPOSED_MATCH`
- `MTS_RECON_STATUS_REDUCED`
- `MTS_RECON_STATUS_REJECTED`
- `MTS_RECON_STATUS_RETURNED`
- `MTS_RECON_STATUS_SUGGESTED_MATCH`
- `MTS_RECON_STATUS_SUSPECTED_DUPLICATE`
- `MTS_RECON_STATUS_UNDERPAID`
- `MTS_RECON_STATUS_UNMATCHED`
- `MTS_RECON_STATUS_WITHIN_TOLERANCE`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_RECON_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_RECON_STATUS_ENUM c : MTS_RECON_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_RECON_STATUS_ENUM valueOf(java.lang.String name)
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

Gets the integer representation of the enumeration

**Returns:** The integer value

### `jvsValue`

```java
public final int jvsValue()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `fromInt`

```java
public static MTS_RECON_STATUS_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_RECON_STATUS_ENUM c : MTS_RECON_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_RECON_STATUS_ENUM.html`, `MTS_RECON_STATUS_ENUM_1.html`
