package ch.epicube.aegis;

import eu.pb4.polymer.blocks.api.PolymerTexturedBlock;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.block.state.BlockState;

/**
 * Same behaviour as {@link SimplePolymerBlock}, but tagged as a Polymer textured block so the
 * supplied {@code visual} BlockState (obtained from {@code PolymerBlockResourceUtils.requestBlock})
 * carries a real custom model/texture from the auto-generated resource pack.
 */
public class TexturedAegisBlock extends SimplePolymerBlock implements PolymerTexturedBlock {
    public TexturedAegisBlock(BlockBehaviour.Properties properties, BlockState visual, AegisBlock type) {
        super(properties, visual, type);
    }
}
