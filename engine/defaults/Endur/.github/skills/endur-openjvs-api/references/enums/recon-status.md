# RECON_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RECON_STATUS extends java.lang.Enum< RECON_STATUS >`

No class-level description documented.

## Constants

- `RECON_STATUS_AMENDED`
- `RECON_STATUS_APPROVED`
- `RECON_STATUS_ATTEMPTED_MATCH`
- `RECON_STATUS_COMPLETE`
- `RECON_STATUS_DUPLICATE`
- `RECON_STATUS_DUPLICATE_CHECK_PENDING`
- `RECON_STATUS_INCOMPLETE`
- `RECON_STATUS_INCREASED`
- `RECON_STATUS_MATCHED`
- `RECON_STATUS_NONE`
- `RECON_STATUS_NUM_TYPES`
- `RECON_STATUS_OVERPAID`
- `RECON_STATUS_PAID`
- `RECON_STATUS_PARTIAL`
- `RECON_STATUS_PROPOSED_MATCH`
- `RECON_STATUS_REDUCED`
- `RECON_STATUS_REJECTED`
- `RECON_STATUS_RETURNED`
- `RECON_STATUS_SUGGESTED_MATCH`
- `RECON_STATUS_SUSPECTED_DUPLICATE`
- `RECON_STATUS_UNDERPAID`
- `RECON_STATUS_UNMATCHED`
- `RECON_STATUS_WITHIN_TOLERANCE`

## Constructors

None documented.

## Methods

### `values`

```java
public static RECON_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RECON_STATUS c : RECON_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RECON_STATUS valueOf(java.lang.String name)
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
public static RECON_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (RECON_STATUS c : RECON_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RECON_STATUS.html`, `RECON_STATUS_1.html`
