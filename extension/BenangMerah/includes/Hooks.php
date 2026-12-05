<?php
/**
 * Adds a box to proposal pages listing proposals in other languages that ask for something
 * similar. The grouping itself is done offline by pipeline/group.py; this extension only reads
 * its output, so the wiki never sends proposal text to an outside service.
 *
 * @license GPL-2.0-or-later
 */

namespace MediaWiki\Extension\BenangMerah;

use Config;
use MediaWiki\Hook\BeforePageDisplayHook;
use MediaWiki\Linker\LinkRenderer;
use MediaWiki\Title\Title;
use OutputPage;
use Skin;

class Hooks implements BeforePageDisplayHook {

	private Config $config;
	private LinkRenderer $linkRenderer;
	private ?array $data = null;

	public function __construct( Config $config, LinkRenderer $linkRenderer ) {
		$this->config = $config;
		$this->linkRenderer = $linkRenderer;
	}

	/**
	 * @param OutputPage $out
	 * @param Skin $skin
	 */
	public function onBeforePageDisplay( $out, $skin ): void {
		$title = $out->getTitle();
		if ( !$title || !$title->inNamespace( NS_MAIN ) || $out->getRequest()->getVal( 'action', 'view' ) !== 'view' ) {
			return;
		}
		$data = $this->loadData();
		if ( !$data ) {
			return;
		}
		$proposal = $data['byTitle'][ $title->getText() ] ?? null;
		if ( !$proposal ) {
			return;
		}
		$group = $data['groups'][ $proposal['group'] ];

		$html = \Html::element( 'h3', [], $out->msg( 'benangmerah-title' )->text() );
		$html .= \Html::element( 'p', [], $out->msg( 'benangmerah-group' )
			->params( $group['id'], $group['size'], count( $group['languages'] ) )->text() );
		if ( $group['shared_words'] ) {
			$html .= \Html::element( 'p', [], $out->msg( 'benangmerah-words' )
				->params( implode( ', ', $group['shared_words'] ) )->text() );
		}

		$items = '';
		foreach ( $proposal['similar_in_other_languages'] as $similar ) {
			$target = Title::newFromText( $similar['title'] );
			if ( !$target ) {
				continue;
			}
			$items .= \Html::rawElement( 'li', [],
				$this->linkRenderer->makeKnownLink( $target, $similar['title'] ) . ' ' .
				\Html::element( 'span', [ 'class' => 'benangmerah-lang' ], '(' . $similar['language'] . ')' )
			);
		}
		if ( $items !== '' ) {
			$html .= \Html::element( 'p', [], $out->msg( 'benangmerah-similar' )->text() );
			$html .= \Html::rawElement( 'ul', [], $items );
		}

		$html .= \Html::rawElement( 'p', [],
			$this->linkRenderer->makeLink( $title->getTalkPageIfDefined() ?? $title, $out->msg( 'benangmerah-notmeant' )->text() )
		);
		$html .= \Html::element( 'p', [ 'class' => 'benangmerah-note' ], $out->msg( 'benangmerah-note' )->text() );

		$out->addModuleStyles( [ 'ext.benangMerah.styles' ] );
		$out->prependHTML( \Html::rawElement( 'div', [ 'class' => 'benangmerah-box' ], $html ) );
	}

	private function loadData(): ?array {
		if ( $this->data !== null ) {
			return $this->data ?: null;
		}
		$this->data = [];
		$file = $this->config->get( 'BenangMerahDataFile' );
		if ( !$file || !is_readable( $file ) ) {
			return null;
		}
		$json = json_decode( file_get_contents( $file ), true );
		if ( !is_array( $json ) ) {
			return null;
		}
		$groups = [];
		foreach ( $json['groups'] as $group ) {
			$groups[ $group['id'] ] = $group;
		}
		$byTitle = [];
		foreach ( $json['proposals'] as $proposal ) {
			$byTitle[ $proposal['title'] ] = $proposal;
		}
		$this->data = [ 'groups' => $groups, 'byTitle' => $byTitle ];
		return $this->data;
	}
}
